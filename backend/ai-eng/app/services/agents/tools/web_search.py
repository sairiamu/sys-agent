from langchain_community.tools import DuckDuckGoSearchRun

search = DuckDuckGoSearchRun()

# result = search.invoke("Obama's first name?")

def web_search(query: str) -> str:
    """
    Use this tool to search the web for up-to-date information. Input should be a search query.
    """
    return search.invoke(query)