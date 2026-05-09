from langchain_ollama import ChatOllama
from tools import web_search
from tools import knowledge_base_query


llm = ChatOllama(
    model="gemma3:1b",
    temperature=0.8
)

def get_rag_tools():
    return [
        {
            "name": "web_search",
            "description": "Use this tool to search the web for up-to-date information. Input should be a search query.",
            "function": web_search
        },
        {
            "name": "knowledge_base_query",
            "description": "Use this tool to query the internal knowledge base for specific information. Input should be a query string.",
            "function": knowledge_base_query
        }
    ]