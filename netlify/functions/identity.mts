import type { UserValidateEvent } from '@netlify/functions';
import { isOwnerEmail } from '../lib/admin-auth.js';

export default {
  userValidate(event: UserValidateEvent) {
    if (!isOwnerEmail(event.user.email)) return event.deny();
  },
};
