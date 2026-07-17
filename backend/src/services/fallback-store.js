/**
 * In-memory user and enquiry stores, served ONLY in non-production
 * environments when the database is unreachable (see fallback-catalog.js).
 * Data lives for the lifetime of the process — enough to develop and
 * demo the full auth and enquiry flows without a local MongoDB.
 */

let userSequence = 0;
const usersByEmail = new Map();
const usersById = new Map();

let enquirySequence = 0;
const enquiries = [];

const publicUser = ({ passwordHash, ...user }) => user;

export const fallbackUsers = {
  findByEmail(email) {
    return usersByEmail.get(email) ?? null;
  },

  findById(id) {
    const user = usersById.get(id);
    return user ? publicUser(user) : null;
  },

  create({ name, email, passwordHash, role }) {
    userSequence += 1;
    const user = { id: `dev-user-${userSequence}`, name, email, passwordHash, role };
    usersByEmail.set(email, user);
    usersById.set(user.id, user);
    return publicUser(user);
  },
};

export const fallbackEnquiries = {
  create({ artworkSlug, subject, name, email, message }) {
    enquirySequence += 1;
    const enquiry = {
      id: `dev-enquiry-${enquirySequence}`,
      artworkSlug,
      subject,
      name,
      email,
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    enquiries.push(enquiry);
    return enquiry;
  },
};
