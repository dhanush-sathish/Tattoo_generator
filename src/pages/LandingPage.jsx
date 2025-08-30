import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {

  const navigate = useNavigate();

  return (
    <main className='mx-w-6xl mx-auto px-6 py-16'>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}>
        <div className='text-center'>
          <h1 className='text-xl md:text-5xl font-extrabold tracking-tight leading-tight'>AI <span className='text-indigo-600'>Tattoo</span> Generator</h1>
          <p className='mt-4 text-lg text-gray-600'>Type an idea → get a clean, black-ink tattoo design, No background, high contrast, ideal for skin</p>
        </div>

        <div className='mt-8 text-center'>
          <button className='inline-flex bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md'
          onClick={() => navigate('/generate')}>
            Generate Tattoo 🔥
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{delay: 0.15, duration: 0.45 }}>
          <div className="aspect-[4/2] rounded-xl bg-gradient-to-br from-indigo-50 to-pink-50 grid place-items-center mt-20">
            <div className="text-center">
              <div className="text-7xl mb-4">🖋️</div>
              <p className="text-gray-600 mt-10">
                Your AI-Designed tattoo will look  like this
              </p>
            </div>
            <p>
              Built with the react + tailwind + OpenRouter by STOZ (CodeJavid)
            </p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  )
}

export default LandingPage