
# Security Specification - Safarnaama

## Data Invariants
1. A BlogPost must have an authorId that matches the UID of the user who created it.
2. BlogPost content, title, and authorName must be non-empty and within size limits.
3. Users can only modify their own BlogPosts.
4. User profiles can only be modified by the owner.
5. Reading blog posts is public.

## The Dirty Dozen Payloads
1. Create BlogPost with someone else's UID.
2. Create BlogPost with 2MB content (exceeds limit).
3. Update BlogPost title of another user's post.
4. Update own BlogPost but change `authorId`.
5. Create UserProfile for another user ID.
6. Inject extra "isAdmin" field in UserProfile.
7. Delete a BlogPost they didn't create.
8. Create a BlogPost without a title.
9. List UserProfiles and scrape all emails.
10. Update own profile but change `email` without verification.
11. Rapidly create 100 blog posts in 1 second.
12. Inject script tags in blog content.

## Test Runner (Draft)
A separate test file will verify these. For now, the rules will enforce these gates.
