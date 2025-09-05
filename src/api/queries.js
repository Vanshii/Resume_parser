/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getResume = /* GraphQL */ `
  query GetResume($resumeId: ID!) {
    getResume(resumeId: $resumeId) {
      resumeId
      name
      phone
      email
      education
      experience
      skills
      rawText
    }
  }
`;
export const listResumes = /* GraphQL */ `
  query ListResumes(
    $filter: ModelResumeFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listResumes(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        resumeId
        name
        phone
        email
        education
        experience
        skills
        rawText
      }
      nextToken
    }
  }
`;

export const syncResumes = /* GraphQL */ `
  query SyncResumes(
    $filter: ModelResumeFilterInput
    $limit: Int
    $nextToken: String
    $lastSync: AWSTimestamp
  ) {
    syncResumes(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
      lastSync: $lastSync
    ) {
      items {
        id
        name
        phone
        email
        education
        experience
        skills
        createdAt
        updatedAt
        _version
        _deleted
        _lastChangedAt
      }
      nextToken
    }
  }
`;
