"""Read one Drive folder, validate the full snapshot and generate a static index."""
import argparse, hashlib, json, os, re, shutil, tempfile
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content"
CAT = json.loads((ROOT/"scripts/catalog.json").read_text(encoding="utf8"))
ALLOWED = {f"{i}.{j}":topic for i,(topic,titles) in enumerate(CAT["chapters"],CAT["first"])
           for j,_ in enumerate(titles,1)}
LESSON = r"ders-(?:0|[1-9][0-9]?)-[1-9][0-9]?\.json"
IMAGE = r"[a-z0-9][a-z0-9_-]{0,79}\.webp"
FIELDS = set("code updatedAt name desc lead image alt title paragraphs exercise note sources".split())

def require(test, msg):
    if not test:
        raise ValueError(msg)

def md5(path):
    return hashlib.md5(path.read_bytes(), usedforsecurity=False).hexdigest()

def fetch(folder, stage):
    from google.oauth2.service_account import Credentials
    from googleapiclient.discovery import build
    require(re.fullmatch(r"[A-Za-z0-9_-]+",folder),"Invalid folder ID")
    key=json.loads(os.environ["GDRIVE_SERVICE_ACCOUNT_JSON"])
    require(key["client_email"]=="bulten-reader@handy-flame-518222-n9.iam.gserviceaccount.com","Unexpected service account")
    creds=Credentials.from_service_account_info(key,scopes=["https://www.googleapis.com/auth/drive.readonly"])
    api=build("drive","v3",credentials=creds,cache_discovery=False).files()
    token=None
    seen=set()
    while True:
        result=api.list(q=f"'{folder}' in parents and trashed=false", spaces="drive",
            fields="nextPageToken,incompleteSearch,files(id,name,md5Checksum,size,mimeType)",
            pageSize=1000,pageToken=token,includeItemsFromAllDrives=True,supportsAllDrives=True).execute(num_retries=4)
        require(not result.get("incompleteSearch"),"Incomplete Drive listing")
        for item in result.get("files",[]):
            name=item["name"]
            doc=re.fullmatch(LESSON,name)
            if not doc and not re.fullmatch(IMAGE,name):
                continue
            require(name not in seen,"Duplicate Drive file: "+name)
            seen.add(name)
            require(item["mimeType"]==("application/json" if doc else "image/webp"),"Wrong MIME: "+name)
            require(0<int(item["size"])<=(256000 if doc else 12000000),"Invalid size: "+name)
            old=DATA/name
            target=stage/name
            if old.is_file() and md5(old)==item["md5Checksum"]:
                shutil.copyfile(old,target)
            else:
                target.write_bytes(api.get_media(fileId=item["id"],supportsAllDrives=True).execute(num_retries=4))
                print("Downloaded",name)
            require(md5(target)==item["md5Checksum"],"MD5 mismatch: "+name)
        token=result.get("nextPageToken")
        if not token:break
    missing={p.name for p in DATA.iterdir()}-seen
    require(not missing,"Missing previously published files, refusing deletion: "+str(sorted(missing)))

def valid_text(s):
    return isinstance(s,str) and s.strip() and '<' not in s and '-----BEGIN' not in s

def index(stage):
    rows=[]
    for path in sorted(stage.iterdir()):
        require(not path.is_symlink() and path.is_file(),"Invalid file")
        if re.fullmatch(IMAGE,path.name):
            buf=path.read_bytes()
            require(buf[:4]==b'RIFF' and buf[8:12]==b'WEBP' and int.from_bytes(buf[4:8],"little")+8==len(buf),path.name)
            continue
        require(re.fullmatch(LESSON,path.name),path.name)
        d=json.loads(path.read_text(encoding="utf8"))
        require(isinstance(d,dict) and set(d)==FIELDS,path.name+" invalid fields")
        require(all(valid_text(d[k]) for k in FIELDS-{"sources","paragraphs"}),path.name+" invalid text")
        code=d["code"]
        require(code in ALLOWED and path.name=="ders-"+code.replace(".","-")+".json",path.name+" code mismatch")
        require(isinstance(d["paragraphs"],list) and d["paragraphs"] and all(map(valid_text,d["paragraphs"])),path.name)
        if code=="7.1":require(len(d["paragraphs"])==6,"7.1 needs six paragraphs")
        require(isinstance(d["sources"],list) and d["sources"],"Missing sources")
        for pair in d["sources"]:
            require(isinstance(pair,list) and len(pair)==2 and all(map(valid_text,pair)) and pair[1].startswith("https://") and urlsplit(pair[1]).hostname,path.name+" invalid source")
        require(re.fullmatch(IMAGE,d["image"]) and (stage/d["image"]).is_file(),path.name+" missing image")
        stamp=datetime.strptime(d["updatedAt"],"%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
        require(stamp<=datetime.now(timezone.utc),"Future timestamp: "+path.name)
        rows.append({**{k:d[k] for k in ("code","name","desc","updatedAt","image","alt")},
            "chapter":ALLOWED[code],"file":CAT["models"].get(code,"ders.html?kod="+code),
            "model":code in CAT["models"],"json":"content/"+path.name,
            "search":" ".join([d["name"],d["desc"],d["lead"],d["title"],*d["paragraphs"]])})
    require(set(CAT["models"])<={r["code"] for r in rows} and (stage/"hero.webp").is_file(),"Missing core content")
    rows.sort(key=lambda r:(r["updatedAt"],r["code"]),reverse=True)
    return json.dumps({"latest":rows[0]["code"],"first":CAT["first"],"chapters":CAT["chapters"],"lessons":rows},ensure_ascii=False,indent=2)+"\n"

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--offline",action="store_true")
    args=p.parse_args()
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        stage=Path(tmp)
        if args.offline:stage=DATA
        else:fetch(os.environ["GDRIVE_FOLDER_ID"],stage)
        payload=index(stage)
        if not args.offline:
            for path in stage.iterdir():
                path.replace(DATA/path.name)
        (ROOT/"index.json").write_text(payload,encoding="utf8")
    print("Validated",len(json.loads(payload)["lessons"]),"lessons")

if __name__=="__main__":main()
