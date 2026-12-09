import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const REASONS = [
  'App no longer needed',
  'App not working',
  'Looking for something else',
  'Found a better option',
  'I just want to delete it',
];

const AccountDeletion: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'accountDeletionRequests'), {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        reason,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Account deletion request failed:', err);
      setError(
        'Sorry, that did not send. Please try again, or email us so we can process your request manually.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="legal-page-container">
      <div className="container form-container">
        <h1>Request for Mobile App Account Deletion</h1>
        <p className="subtitle">
          You may choose to permanently delete your account in the Undergrounds REE Mobile Application by Engr. Clibourn E. Quiapo.
          To do this, kindly fill out this form to request the permanent deletion of your mobile app account.
        </p>

        {isSubmitted ? (
          <div className="success-message">
            <h3>Request Submitted Successfully</h3>
            <p>This process may take up to 7 days to complete. One of our support representatives shall accommodate your request. You will receive a notification email once the request has been completed.</p>
          </div>
        ) : (
          <form className="standalone-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Complete Name *</label>
              <input
                type="text"
                required
                className="form-control"
                placeholder="Your registered name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                required
                className="form-control"
                placeholder="Your registered email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label>Reason for Request *</label>
              <div className="radio-group">
                {REASONS.map((option) => (
                  <label className="radio-label" key={option}>
                    <input
                      type="radio"
                      name="reason"
                      value={option}
                      required
                      checked={reason === option}
                      onChange={(e) => setReason(e.target.value)}
                      disabled={submitting}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            {error && (
              <p style={{ color: '#e5484d', marginTop: '16px', marginBottom: 0 }}>{error}</p>
            )}

            <button
              type="submit"
              className="btn btn-danger"
              style={{ width: '100%', marginTop: '20px' }}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Request Account Deletion'}
            </button>
          </form>
        )}

        <section className="legal-section" style={{ marginTop: '48px' }}>
          <h2>What happens to your data</h2>
          <p>
            Once we verify that the request came from the registered account holder, we permanently
            delete the following from the Undergrounds REE Mobile Application:
          </p>
          <ul>
            <li>Your login account and authentication credentials.</li>
            <li>Your profile information, including name, email address and contact number.</li>
            <li>Your exam history, quiz scores and progress tracking.</li>
            <li>Your leaderboard entries.</li>
            <li>Any content, questions or reviews you submitted.</li>
            <li>Your device push-notification tokens and in-app notifications.</li>
          </ul>

          <h2>What we keep, and for how long</h2>
          <p>
            We retain payment and enrollment records for as long as Philippine tax and accounting
            law requires us to keep them, even after your account is deleted. These records are kept
            for bookkeeping only and are no longer linked to an active account.
          </p>
          <p>
            Deletion is completed within 7 days of your request. Copies held in encrypted system
            backups are purged within 30 days, after which no trace of your account remains.
          </p>
          <p>
            You may also delete your account directly in the mobile app under
            {' '}<strong>Settings &rarr; Delete Account</strong>, which removes your data immediately
            without going through this form.
          </p>
        </section>
      </div>
      </div>
    </PageTransition>
  );
};

export default AccountDeletion;
