import React from 'react';
import { ToastContext } from '../ToastProvider';
import Button from '../Button';

import styles from '../ToastPlayground/ToastPlayground.module.css';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastForm() {
  const [message, setMessage] = React.useState('');
  const [variant, setVariant] = React.useState('notice');

  const { addToast } = React.useContext(ToastContext);

  const onSubmit = (event) => {
    event.preventDefault();

    addToast(message, variant)
    setMessage('')
    setVariant('notice')
  }

  return <form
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
                <Button>
                  Pop Toast!
                </Button>
              </div>
            </div>
          </form>;
}

export default ToastForm;
