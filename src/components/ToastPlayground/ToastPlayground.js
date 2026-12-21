import React from 'react';

import Button from '../Button';

import ToastShelf from '../ToastShelf';

import styles from './ToastPlayground.module.css';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastPlayground() {
  const [toasts, setToasts] = React.useState([])
  const [message, setMessage] = React.useState('');
  const [variant, setVariant] = React.useState('notice');

  const onSubmit = (event) => {
    event.preventDefault();

    const id = crypto.randomUUID()

    const newToast = {
      id: id,
      message: message,
      variant: variant,
      dismiss: () => {
        setToasts((toasts) => {
          const updatedToasts = toasts.filter((toast) => toast.id !== id);
          setToasts(updatedToasts)
        })
      }
    }
    const newToasts = [...toasts, newToast]
    setToasts(newToasts)
    setMessage('')
    setVariant('notice')
  }

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <ToastShelf toasts={toasts}/>

      <div className={styles.controlsWrapper}>
        <form
          onSubmit={onSubmit}
        >
          <div className={styles.row}>
            <label
              htmlFor="message"
              className={styles.label}
              style={{ alignSelf: 'baseline' }}
            >
              Message
            </label>
            <input
              id="message-field"
              value={message}
              onChange={event => {
                setMessage(event.target.value);
              }}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.label}>Variant</div>
            <div
              className={`${styles.inputWrapper} ${styles.radioWrapper}`}
            >
              <fieldset>
                {VARIANT_OPTIONS.map(option => (
                  <label htmlFor={`variant-${option}`} key={option}>
                    <input
                      type="radio"
                      name={`variant-${option}`}
                      id={`variant-${option}`}
                      value={option}
                      checked={variant === option}
                      onChange={event => {
                        setVariant(event.target.value)
                      }}
                    />
                    {option}
                  </label>
                ))}
              </fieldset>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.label} />
            <div
              className={`${styles.inputWrapper} ${styles.radioWrapper}`}
            >
              <Button className='submit'>
                Pop Toast!
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ToastPlayground;
