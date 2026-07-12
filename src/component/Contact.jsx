import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className='max-w-2xl mx-auto px-4 py-12'>
      <h1 className='text-3xl font-bold text-gray-800 mb-2 text-center'>
        Contact Us
      </h1>
      <p className='text-gray-500 text-center mb-8'>
        Have a question or feedback? We'd love to hear from you.
      </p>

      <form
        onSubmit={handleSubmit}
        className='bg-white shadow-md rounded-xl p-8 space-y-5 border border-gray-100'
      >
        <div>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Name
          </label>
          <input
            type='text'
            id='name'
            name='name'
            value={formData.name}
            onChange={handleChange}
            required
            placeholder='Your name'
            className='w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent'
          />
        </div>

        <div>
          <label
            htmlFor='email'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Email
          </label>
          <input
            type='email'
            id='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            required
            placeholder='you@example.com'
            className='w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent'
          />
        </div>

        <div>
          <label
            htmlFor='message'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Message
          </label>
          <textarea
            id='message'
            name='message'
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder='Write your message here...'
            className='w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent resize-none'
          />
        </div>

        <button
          type='submit'
          className='w-full cursor-pointer bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg px-5 py-2.5 text-sm transition-colors shadow-sm'
        >
          Send Message
        </button>

        {submitted && (
          <p className='text-green-600 text-sm text-center pt-2'>
            Thanks! Your message has been sent.
          </p>
        )}
      </form>
    </div>
  )
}

export default Contact