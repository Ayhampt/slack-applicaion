import '../processors/mailProcessor.js';

import mailQueue from '../queues/mailQueue.js';

export const addEmailToQueue = async (emailData) => {
  try {
    await mailQueue.add(emailData);
    console.log('Email added to mail queue successfully');
  } catch (error) {
    console.log('Add email to mail queue error', error);
  }
};
