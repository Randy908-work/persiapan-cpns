#!/bin/bash
# build test copy of index.html exposing internals
python3 - "$1" "$2" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf8').read()
i=s.rfind("boot();\n}")
assert i>0
s=s[:i]+"window.__T={SETS,TRYOUTS,scoreTO,findTO,setStat,get P(){return P},finishTO,left:typeof left!=='undefined'?left:null,PG:typeof PG!=='undefined'?PG:null,ambangTO:typeof ambangTO!=='undefined'?ambangTO:null};\n"+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
PY
