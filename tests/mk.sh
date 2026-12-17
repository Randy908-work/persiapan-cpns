#!/bin/bash
# build test copy of index.html exposing internals
python3 - "$1" "$2" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf8').read()
i=s.rfind("boot();\n}")
assert i>0
s=s[:i]+"window.__T={SETS,TRYOUTS,scoreTO,findTO,setStat,get P(){return P},finishTO,left:typeof left!=='undefined'?left:null,PG:typeof PG!=='undefined'?PG:null,ambangTO:typeof ambangTO!=='undefined'?ambangTO:null,KUR:typeof KUR!=='undefined'?KUR:null,tagOf:typeof tagOf!=='undefined'?tagOf:null,FIG_ERR:typeof FIG_ERR!=='undefined'?FIG_ERR:null,VAL_TKP:typeof VAL_TKP!=='undefined'?VAL_TKP:null,SUB,MODUL:typeof MODUL!=='undefined'?MODUL:null,modulData:typeof modulData!=='undefined'?modulData:null,soalData:typeof soalData!=='undefined'?soalData:null,durTO:typeof durTO!=='undefined'?durTO:null,fullTO:typeof fullTO!=='undefined'?fullTO:null,SKD_PROFIL:typeof SKD_PROFIL!=='undefined'?SKD_PROFIL:null,cekRubrik:typeof cekRubrik!=='undefined'?cekRubrik:null};\n"+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
PY
