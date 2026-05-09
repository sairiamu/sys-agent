import chromadb


class Retriever:
    def __init__(self, collection_name: str):
        self.client = chromadb.Client()
        self.collection = self.client.get_collection(name=collection_name)

    def retrieve(self, query: str, n_results: int = 5):
        results = self.collection.query(
            query_texts=[query],
            n_results=n_results
        )
        return results['documents'][0]