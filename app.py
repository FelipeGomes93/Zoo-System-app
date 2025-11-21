from flask import Flask, jsonify, request

import json
import os


CAMINHO_ANIMAIS = os.path.join("data", "animais.json")
CAMINHO_CUIDADOS = os.path.join("data", "cuidados.json")

def carregar_dados(caminho):
    try:
            with open(caminho, "r", encoding="utf-8") as arquivo:
                return json.load(arquivo)
    except (FileNotFoundError, json.JSONDecodeError):
        return [] 


def salvar_dados(caminho, dados):
    with open(caminho, "w", encoding="utf-8") as arquivo:
        json.dump(dados, arquivo, ensure_ascii=False, indent=4)

app = Flask(__name__)

from flask_cors import CORS
CORS(app)

animais = carregar_dados(CAMINHO_ANIMAIS)

cuidados = carregar_dados(CAMINHO_CUIDADOS)

@app.route("/")
def home():
     return jsonify({"mensagem": "API funcionando!"})

@app.route("/animais/<int:id>", methods=["GET"])
def obter_animal(id):
    for animal in animais:
        if animal["id"] == id:
            return jsonify(animal)
    return jsonify({"erro": "Animal não encontrado"}), 404

@app.route("/animais", methods=["GET"])
def listar_animais():
    return jsonify(animais)

@app.route("/animais", methods=["POST"])
def cadastrar_animal():
    dados = request.get_json()

    novo_animal = {
        "id": len(animais) + 1,
        "nome": dados.get("nome"),
        "descricao": dados.get("descricao"),
        "data_nascimento": dados.get("data_nascimento"),
        "especie": dados.get("especie"),
        "habitat": dados.get("habitat"),
        "pais_origem": dados.get("pais_origem")
    } 

    animais.append(novo_animal)
    salvar_dados(CAMINHO_ANIMAIS, animais)

    return jsonify({"mensagem" : "Animal cadastrado com sucesso!"})

@app.route("/animais/<int:id>", methods=["PUT"])
def atualizar_animal(id):
    dados = request.get_json()

    for animal in animais:
        if animal["id"] == id:
            animal["nome"] = dados.get("nome", animal["nome"])
            animal["descricao"] = dados.get("descricao", animal["descricao"])
            animal["data_nascimento"] = dados.get("data_nascimento", animal["data_nascimento"])
            animal["especie"] = dados.get("especie", animal["especie"])
            animal["habitat"] = dados.get("habitat", animal["habitat"])
            animal["pais_origem"] = dados.get("pais_origem", animal["pais_origem"])

            salvar_dados(CAMINHO_ANIMAIS, animais)

            return jsonify({"mensagem": "Animal atualizado com sucesso!"})

    return jsonify({"erro": "Animal não encontrado"}), 404

@app.route("/animais/<int:id>", methods=["DELETE"])
def remover_animal(id):
    for animal in animais:
        if animal["id"] == id:
            animais.remove(animal)
            salvar_dados(CAMINHO_ANIMAIS, animais)
            return jsonify({"mensagem": "Animal removido com sucesso!"})
    return jsonify({"erro": "Animal não encontrado"}), 404

@app.route("/cuidados", methods=["GET"])
def listar_cuidados():
    return jsonify(cuidados)

@app.route("/cuidados", methods=["POST"])
def cadastrar_cuidado():
    dados = request.get_json()

    novo_cuidado = {
        "id": len(cuidados) + 1,
        "nome": dados.get("nome"),
        "descricao": dados.get("descricao"),
        "frequencia": dados.get("frequencia")
    }

    cuidados.append(novo_cuidado)

    salvar_dados(CAMINHO_CUIDADOS, cuidados)

    return jsonify({"mensagem": "Cuidado cadastrado com sucesso!"})

@app.route("/cuidados/<int:id>", methods=["PUT"])
def atualizar_cuidado(id):
    dados = request.get_json()

    for cuidado in cuidados:
        if cuidado["id"] == id:
            cuidado["nome"] = dados.get("nome", cuidado["nome"])
            cuidado["descricao"] = dados.get("descricao", cuidado["descricao"])
            cuidado["frequencia"] = dados.get("frequencia", cuidado["frequencia"])
            salvar_dados(CAMINHO_CUIDADOS, cuidados)
            return jsonify({"mensagem": "Cuidado atualizado com sucesso!"})
    return jsonify({"erro": "Cuidado não encontrado"}), 404

@app.route("/cuidados/<int:id>", methods=["DELETE"])
def deletar_cuidado(id):
    for cuidado in cuidados:
        if cuidado["id"] == id:
            cuidados.remove(cuidado)
            salvar_dados(CAMINHO_CUIDADOS, cuidados)
            return jsonify({"mensagem": "Cuidado removido com sucesso!"})        
    return jsonify({"erro": "Cuidado não encontrado"}), 404

if __name__ == "__main__":
    app.run(debug=True)