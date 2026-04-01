from flask import Flask, jsonify
import socket

app = Flask(__name__)

@app.route("/")
def status():
    # socket.gethostname() retorna o hostname do container.
    # Como cada container tem um hostname diferente (definido pelo Docker),
    # isso permite identificar QUAL instância respondeu a requisição.
    return jsonify({
        "host": socket.gethostname(),
        "status": "ok"
    })

if __name__ == "__main__":
    # host="0.0.0.0" faz o Flask escutar em todas as interfaces de rede.
    # Sem isso, ele escuta só em 127.0.0.1 (localhost) e o Nginx
    # não conseguiria alcançar o Flask de outro container.
    app.run(host="0.0.0.0", port=5000)