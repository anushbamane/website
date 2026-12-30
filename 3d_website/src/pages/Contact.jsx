
import { Suspense, useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { Canvas } from '@react-three/fiber';

import Loader from '../components/Loader';
import Fox from '../models/Fox';
import useAlert from '../hooks/useAlert';
import Alert from '../components/Alert';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState('idle');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submissionLock = useRef(false);

  const { alert, showAlert, hideAlert } = useAlert();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    console.log('Submit triggered');
    e.preventDefault();

    if (submissionLock.current) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    let errorMessage = '';

    if (name.length < 2 || name.length > 50) {
      errorMessage = 'Name must be between 2 and 50 characters.';
    } else if (email.length > 254 || !emailRegex.test(email)) {
      errorMessage = 'Please enter a valid email address.';
    } else if (message.length < 10 || message.length > 1000) {
      errorMessage = 'Message must be between 10 and 1000 characters.';
    }

    if (errorMessage) {
      showAlert({
        text: errorMessage,
        type: 'danger'
      });

      setTimeout(() => {
        hideAlert();
      }, 3000);

      return;
    }

    submissionLock.current = true;
    setIsLoading(true);
    setCurrentAnimation('hit');
    console.log('Animation set to hit');

    emailjs.send(
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
      {
        from_name: name,
        to_name: "pepo",
        from_email: email,
        to_email: 'contact@pepo.com',
        message: message
      },
      import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        console.log('Email sent successfully');

        setIsLoading(false);
        setIsSubmitted(true);

        showAlert({
          text: 'Message sent successfully!',
          type: 'success'
        });

        setTimeout(() => {
          hideAlert();
          setCurrentAnimation('idle');
          setForm({ name: '', email: '', message: '' });

          setIsSubmitted(false);
          submissionLock.current = false;
        }, 3000);
      })
      .catch((error) => {
        setIsLoading(false);
        setCurrentAnimation('idle');
        submissionLock.current = false;

        console.error('EmailJS error:', error);

        showAlert({
          text: 'Unable to send your message. Please try again.',
          type: 'danger'
        });

        setTimeout(() => {
          hideAlert();
        }, 3000);
      });
  };

  const handleFocus = () => {
    if (submissionLock.current) return;

    console.log('Focus event: walk');
    setCurrentAnimation('walk');
  };

  const handleBlur = () => {
    console.log('Blur event: idle');

    if (submissionLock.current) return;

    setCurrentAnimation('idle');
  };

  return (
    <section className="relative grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-12 items-center max-container">
      {alert.show && <Alert {...alert} />}

      <div className="w-full min-w-0 flex flex-col">
        <h1 className="head-text">Get In Touch</h1>

        <form
          aria-label="Contact form"
          className="w-full flex flex-col gap-7 mt-8 sm:mt-10 xl:mt-14"
          onSubmit={handleSubmit}
        >
          <label className="text-black-500 font-semibold">
            Name
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your name"
              minLength={2}
              maxLength={50}
              required
              value={form.name}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-black-500 font-semibold">
            Email
            <input
              type="email"
              name="email"
              className="input"
              placeholder="you@example.com"
              maxLength={254}
              required
              value={form.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-black-500 font-semibold">
            Your Message
            <textarea
              name="message"
              rows={4}
              className="textarea"
              placeholder="Write your message here..."
              minLength={10}
              maxLength={1000}
              required
              value={form.message}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <button
            type="submit"
            className="btn"
            disabled={isLoading || isSubmitted}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            {isLoading ? 'Sending...' : isSubmitted ? 'Sent!' : 'Send Message'}
          </button>
        </form>
      </div>

      <div className="w-full h-[350px] sm:h-[420px] xl:h-[500px]">
        <Canvas
          camera={{
            position: [0, 0, 5],
            fov: 80,
            near: 0.1,
            far: 1000
          }}
        >
          <directionalLight intensity={2.5} position={[0, 0, 1]} />
          <ambientLight intensity={0.4} />

          <Suspense fallback={<Loader />}>
            <Fox
              currentAnimation={currentAnimation}
              position={[0.5, 0.35, 0]}
              rotation={[12.6, -0.6, 0]}
              scale={[0.6, 0.6, 0.6]}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default Contact;
