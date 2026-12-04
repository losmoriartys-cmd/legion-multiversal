"""Small Cloudflare D1 REST client for GitHub Actions."""
from __future__ import annotations
import json
import os
import urllib.error
import urllib.request
from typing import Any

class D1Error(RuntimeError):
    pass

class D1Client:
    def __init__(self, account_id: str, database_id: str, api_token: str, timeout: int = 30):
        self.account_id=account_id
        self.database_id=database_id
        self.api_token=api_token
        self.timeout=timeout
        self.url=("https://api.cloudflare.com/client/v4/accounts/"+account_id+
                  "/d1/database/"+database_id+"/query")

    @classmethod
    def from_env(cls):
        account=os.environ.get("CLOUDFLARE_ACCOUNT_ID","").strip()
        database=os.environ.get("ROSTER_D1_DATABASE_ID","").strip()
        token=os.environ.get("CLOUDFLARE_API_TOKEN","").strip()
        if not (account and database and token):
            raise D1Error("Faltan CLOUDFLARE_ACCOUNT_ID, ROSTER_D1_DATABASE_ID o CLOUDFLARE_API_TOKEN en el entorno preview.")
        return cls(account,database,token)

    @staticmethod
    def _params(values):
        result=[]
        for value in values or []:
            if isinstance(value,bool): result.append("1" if value else "0")
            elif value is None: raise D1Error('Usá NULLIF(?, \'\') para representar SQL NULL en la API REST de D1.')
            else: result.append(str(value))
        return result

    def _request(self,body):
        request=urllib.request.Request(
            self.url,
            data=json.dumps(body,ensure_ascii=False).encode("utf-8"),
            headers={"Authorization":"Bearer "+self.api_token,
                     "Content-Type":"application/json","Accept":"application/json"},
            method="POST")
        try:
            with urllib.request.urlopen(request,timeout=self.timeout) as response:
                payload=json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            detail=""
            try: detail=" ".join(exc.read(500).decode("utf-8",errors="replace").split())[:400]
            except Exception: pass
            raise D1Error("Cloudflare D1 respondió HTTP {}: {}".format(exc.code,detail)) from exc
        except (urllib.error.URLError,TimeoutError,json.JSONDecodeError) as exc:
            raise D1Error("No se pudo completar la solicitud a Cloudflare D1: "+str(exc)) from exc
        if not isinstance(payload,dict) or payload.get("success") is False:
            errors=payload.get("errors",[]) if isinstance(payload,dict) else []
            raise D1Error("Cloudflare D1 rechazó la consulta: "+json.dumps(errors,ensure_ascii=False)[:500])
        return payload

    @staticmethod
    def _items(payload):
        result=payload.get("result") or []
        if isinstance(result,dict): result=[result]
        if not isinstance(result,list): raise D1Error("Respuesta D1 con formato inesperado.")
        for item in result:
            if isinstance(item,dict) and item.get("success") is False:
                raise D1Error("Cloudflare D1 informó un error SQL.")
        return [item for item in result if isinstance(item,dict)]

    def query(self,sql,params=None):
        items=self._items(self._request({"sql":sql,"params":self._params(params)}))
        return items[0].get("results") or [] if items else []

    def batch(self,statements):
        if not statements:return []
        body={"batch":[{"sql":item["sql"],"params":self._params(item.get("params"))} for item in statements]}
        return self._items(self._request(body))
