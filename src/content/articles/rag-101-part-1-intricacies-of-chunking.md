<h3>What is Chunking?</h3><p>Chunking is the foundational process of splitting massive data sources, such as PDFs, text files, or JSON logs, into smaller, digestible segments of text. Each chunk should ideally capture a cohesive piece of an idea from the source material.</p><p>Because Large Language Models (LLMs) have context windows and vector databases perform best with focused, granular pieces of information, choosing the right chunking strategy can make or break your Retrieval-Augmented Generation (RAG) pipeline.</p><figure><img src="__BASE_URL__articles/rag-101-part-1-intricacies-of-chunking-1.png" alt="" loading="lazy" decoding="async"></figure><h3>1. Fixed-Length Chunking</h3><p>Fixed-length chunking splits data into chunks of equal predetermined sizes, typically measured by character count or word count, say, 500 words. The first chunk contains words 1 to 500, the second contains 501 to 1000, and so on.</p><p>Because boundaries are calculated strictly by length, a split can happen mid-paragraph or even mid-sentence, cutting off critical context. To mitigate this, developers use an overlap buffer, repeating the last 50 words of chunk 1 at the start of chunk 2, so ideas aren’t completely lost between boundaries.</p><p><strong>Upsides:</strong></p><ul><li>Incredibly easy and fast to implement.</li><li>Reliable fallback for messy data formats like PDFs, where paragraph breaks are frequently destroyed during text extraction.</li></ul><p><strong>Downsides:</strong></p><ul><li>Zero flexibility regarding logical boundaries; text is cut off arbitrarily.</li><li>Frequently generates obsolete, noisy chunks with half-baked contexts that confuse the retriever.</li></ul><p><strong>Code Implementation:</strong></p><pre><code>def fixed_length_chunk(text, chunk_size=500, overlap=50):
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = &quot; &quot;.join(words[i:i + chunk_size])
        chunks.append(chunk)
    return chunks</code></pre><h3>2. Paragraph (Structured) Chunking</h3><p>Paragraph chunking splits text naturally based on structural boundaries, treating every paragraph as an individual chunk.</p><p><strong>Upsides:</strong></p><ul><li>Preserves natural semantic boundaries since human writers already group related sentences into paragraphs.</li><li>Keeps chunks structurally meaningful without arbitrary character cutoffs.</li></ul><p><strong>Downsides:</strong></p><ul><li>Highly dependent on clean formatting. It struggles heavily with data types like raw PDF extractions where paragraph formatting and line breaks are lost.</li><li>Paragraph lengths can vary wildly, as some might be a single punchy sentence while others span multiple dense lines, creating inconsistent chunk sizes.</li></ul><p><strong>Code Implementation:</strong></p><pre><code>def paragraph_chunk(text):
    # Splits text by double line breaks which typically represent paragraphs
    paragraphs = text.split(&quot;\n\n&quot;)
    # Clean up empty strings or whitespace-only paragraphs
    chunks = [p.strip() for p in paragraphs if p.strip()]
    return chunks</code></pre><h3>3. Semantic Chunking</h3><p>Semantic chunking is a more intelligent approach that splits text based on meaning rather than arbitrary physical lengths. It breaks text down into individual sentences, generates embeddings for them, and measures the cosine similarity between consecutive sentences. If the similarity drops past a certain threshold, it detects a shift in context and drops a chunk boundary right there.</p><p><strong>Upsides:</strong></p><ul><li>Dynamically variable chunk sizes, allowing dense technical explanations to stay whole while rapid-fire lists split cleanly.</li><li>Preserves context tightly, ensuring the retriever captures complete thoughts instead of cut-off fragments.</li></ul><p><strong>Downsides:</strong></p><ul><li>Computationally expensive and slower, as every single sentence must be split, embedded, and mathematically compared before final chunking can occur.</li></ul><p><strong>Code Implementation:</strong></p><pre><code>def semantic_chunk_text(sentences, sentence_embeddings, similarity_threshold=0.5, max_chunk_size=800):
    if not sentences:
        return []
 
    chunks = []
    current_chunk_sentences = [sentences[0]]
    current_chunk_len = len(sentences[0])
 
    for i in range(1, len(sentences)):
        prev_embedding = sentence_embeddings[i - 1]
        curr_embedding = sentence_embeddings[i]
 
        similarity = np.dot(prev_embedding, curr_embedding) / (
            np.linalg.norm(prev_embedding) * np.linalg.norm(curr_embedding)
        )
 
        would_exceed_size = current_chunk_len + len(sentences[i]) &gt; max_chunk_size
 
        if similarity &lt; similarity_threshold or would_exceed_size:
            chunks.append(&quot; &quot;.join(current_chunk_sentences))
            current_chunk_sentences = [sentences[i]]
            current_chunk_len = len(sentences[i])
        else:
            current_chunk_sentences.append(sentences[i])
            current_chunk_len += len(sentences[i])
 
    if current_chunk_sentences:
        chunks.append(&quot; &quot;.join(current_chunk_sentences))
 
    return chunks</code></pre><h3>4. Other Chunking Methods</h3><p>Beyond fixed length, paragraphs, and semantic chunking, several advanced strategies have emerged to tackle complex documents and messy text structures.</p><p><strong>Recursive Character Splitting</strong> Recursive character splitting is the industry standard default in frameworks like LangChain. Instead of splitting text blindly at an exact character count, it uses a cascading list of separators, usually checking for double newlines, single newlines, spaces, and empty strings in order. It tries to split the text at the largest natural separator possible. If a chunk is still too big, it moves down to the next separator. This ensures related sentences and paragraphs stay together as much as possible without breaking words in half.</p><p><strong>Code Implementation:</strong></p><pre><code>def recursive_character_chunk(text, max_chunk_size=500, overlap=50):
    separators = [&quot;\n\n&quot;, &quot;\n&quot;, &quot; &quot;, &quot;&quot;]
    
    def _split(text, separators):
        if len(text) &lt;= max_chunk_size:
            return [text]
        
        current_sep = separators[0]
        next_separators = separators[1:] if len(separators) &gt; 1 else [&quot;&quot;]
        
        splits = text.split(current_sep)
        chunks = []
        current_chunk = &quot;&quot;
        
        for part in splits:
            if len(current_chunk) + len(part) + len(current_sep) &lt;= max_chunk_size:
                current_chunk += (current_sep if current_chunk else &quot;&quot;) + part
            else:
                if current_chunk:
                    chunks.append(current_chunk)
                if len(part) &gt; max_chunk_size:
                    chunks.extend(_split(part, next_separators))
                else:
                    current_chunk = part
        if current_chunk:
            chunks.append(current_chunk)
        return chunks
  return _split(text, separators)</code></pre><p><strong>Agentic Chunking</strong> Agentic chunking outsources the decision-making process to an LLM. You first chop your document into tiny raw fragments, feed them to a language model with a custom prompt, and instruct it to read through and group them dynamically based on complete thoughts and topic continuity. While it yields incredible retrieval accuracy and handles messy documents brilliantly, it is computationally expensive and slow to run during the initial data indexing phase.</p><p><strong>Late Chunking</strong> Late chunking is a cutting-edge technique enabled by modern long-context embedding models. In a traditional pipeline, you chop text first and embed each piece separately, which strips away the wider document context. Late chunking flips this process. You pass the entire document through a transformer model first to get token-level embeddings for the whole text, and then pool or group those tokens into chunks afterward. This ensures every individual chunk retains full awareness of the overarching document context.</p>
