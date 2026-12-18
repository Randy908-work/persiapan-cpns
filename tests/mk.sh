#!/bin/bash
# build test copy of index.html exposing internals
python3 - "$1" "$2" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf8').read()
i=s.rfind("boot();\n}")
assert i>0
s=s[:i]+"window.__T={SETS,TRYOUTS,scoreTO,findTO,setStat,get P(){return P},finishTO,left:typeof left!=='undefined'?left:null,PG:typeof PG!=='undefined'?PG:null,ambangTO:typeof ambangTO!=='undefined'?ambangTO:null,KUR:typeof KUR!=='undefined'?KUR:null,tagOf:typeof tagOf!=='undefined'?tagOf:null,FIG_ERR:typeof FIG_ERR!=='undefined'?FIG_ERR:null,VAL_TKP:typeof VAL_TKP!=='undefined'?VAL_TKP:null,SUB,MODUL:typeof MODUL!=='undefined'?MODUL:null,modulData:typeof modulData!=='undefined'?modulData:null,soalData:typeof soalData!=='undefined'?soalData:null,durTO:typeof durTO!=='undefined'?durTO:null,fullTO:typeof fullTO!=='undefined'?fullTO:null,SKD_PROFIL:typeof SKD_PROFIL!=='undefined'?SKD_PROFIL:null,cekRubrik:typeof cekRubrik!=='undefined'?cekRubrik:null,BP:typeof BP!=='undefined'?BP:null,KAL:typeof KAL!=='undefined'?KAL:null,KAL_ERR:typeof KAL_ERR!=='undefined'?KAL_ERR:null,REF:typeof REF!=='undefined'?REF:null,SUBMAT:typeof SUBMAT!=='undefined'?SUBMAT:null,LV_DK:typeof LV_DK!=='undefined'?LV_DK:null,cakupan:typeof cakupan!=='undefined'?cakupan:null,bankUnik:typeof bankUnik!=='undefined'?bankUnik:null,duplikasi:typeof duplikasi!=='undefined'?duplikasi:null,pbOK:typeof pbOK!=='undefined'?pbOK:null,kelemahan:typeof kelemahan!=='undefined'?kelemahan:null,rekomendasi:typeof rekomendasi!=='undefined'?rekomendasi:null,soalIdOf:typeof soalIdOf!=='undefined'?soalIdOf:null,modTeks:typeof modTeks!=='undefined'?modTeks:null,polaOf:typeof polaOf!=='undefined'?polaOf:null,SK_OF:typeof SK_OF!=='undefined'?SK_OF:null,QA531:typeof QA531!=='undefined'?QA531:null,QA531_ERR:typeof QA531_ERR!=='undefined'?QA531_ERR:null};\n"+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
PY
