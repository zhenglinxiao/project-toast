import React from 'react';

import Button from '../Button';

import Toast from '../Toast';

import styles from './ToastPlayground.module.css';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastPlayground() {
  const [message, setMessage] = React.useState('');
  const [variant, setVariant] = React.useState('notice');
  const [showToast, setShowToast] = React.useState(false);

  const hideToast = (event) => {
    event.preventDefault();
    setShowToast(false)
  }

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <Toast message={message} variant={variant} hidden={!showToast} hideToast={hideToast}/>

      <div className={styles.controlsWrapper}>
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
            <Button onClick={e => {
              e.preventDefault();
              setShowToast(true)
            }}>
              Pop Toast!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ToastPlayground;
