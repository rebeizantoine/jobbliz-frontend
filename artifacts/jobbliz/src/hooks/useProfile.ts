/**
 * Re-exports profile hooks from @workspace/api-client-react.
 *
 * Components import from this single local path so that migrating away
 * from the workspace package only requires changing this one file.
 */

export {
  useGetProfile,
  useUpdateProfile,
  getGetProfileQueryKey,
} from '@workspace/api-client-react';

export type {
  Profile,
  WorkExperience,
  Education,
  Skill,
  Certification,
  SocialLink,
} from '@workspace/api-client-react';
