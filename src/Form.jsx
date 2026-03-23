import React, { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

function Form() {
  const formRef = useRef(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState({ type: '', text: '' })

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_ezdl7wy'
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_gfcdsuy'
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'yArDZG89E0riU7BUP'

  const sendEmail = async (event) => {
    event.preventDefault()

    if (!formRef.current) return

    setIsSending(true)
    setStatus({ type: '', text: '' })

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setStatus({ type: 'success', text: 'Message sent successfully!' })
      formRef.current.reset()
    } catch (error) {
      setStatus({
        type: 'error',
        text: 'Failed to send message. Please try again.',
      })
      console.error('EmailJS send error:', error)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={sendEmail} className="space-y-4 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
        />
      </div>

      <textarea
        name="message"
        placeholder="Your Message"
        required
        rows={6}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
      />

      <button
        type="submit"
        disabled={isSending}
        className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSending ? 'Sending...' : 'Send Message'}
      </button>

      {status.text && (
        <p className={status.type === 'success' ? 'text-sm text-emerald-400' : 'text-sm text-rose-400'}>
          {status.text}
        </p>
      )}
    </form>
  )
}

export default Form