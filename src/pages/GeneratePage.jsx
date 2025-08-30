import InkLoader from "../components/inkLoader"
import ImagePreview from "../components/imagePreview"
import IdeaForm from "../components/ideaForm"
import { useState } from "react"

const GeneratePage = () => {

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handelGenerate = async(prompt) => {

    try {

      setLoading(true);
      setError("");
      setImage(null);

      //------------ OpenRouter Call------------

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'http://localhost:5174', // Optional. Site URL for rankings on openrouter.ai.
          'X-Title': 'AI Tattoo Generator', // Optional. Site title for rankings on openrouter.ai.
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash-image-preview:free',
          messages: [
            {
              role: 'user',
              content: `Create a unique tattoo design based on this idea: "${prompt}" 
              Tattoo style must be clean, high-contrast  and suitable for body ink.
              Prefer color with detailed line art and shading. Avoid text and backgrounds`
            },
          ],
          // ask for image output
          modalities: [ "image" , "text" ] 
        }),
      });

      const text = await res.text();

      if (!text) throw new Error("Empty response");

      const data = JSON.parse(text);

      const msg = data?.choices?.[0]?.message;

      const imgurl = msg?.images?.[0]?.image_url?.url;

      if (!imgurl) throw new Error("No images returned from model.");
      setImage(imgurl)


    } catch (err) {
      console.error(err);
      setError("Failed to generate the image. chech API key/modeland try again.")
    }
    finally {
      setLoading(false);
    }

  }

  

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <IdeaForm onGenerate={handelGenerate} />

      <div className="mt-8"> 
        {loading ? (<InkLoader label="Drawing your tattoo..." />):(<ImagePreview image={image} error={error} />)}
      </div>
      
    </main>
  )
}

export default GeneratePage