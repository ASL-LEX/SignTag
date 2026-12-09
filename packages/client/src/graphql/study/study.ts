/* Generated File DO NOT EDIT. */
/* tslint:disable */
//@ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import * as Types from '../graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type CreateStudyDownloadRequest = {
  study: string | number;
};

export type StudyConfigInput = {
  disableClear?: boolean | null | undefined;
  disableSameUserEntryTagging?: boolean | null | undefined;
  showPriorCue?: boolean | null | undefined;
  sortByEntryID?: boolean | null | undefined;
};

export type StudyCreate = {
  description: string;
  instructions: string;
  name: string;
  project: string | number;
  studyConfig?: StudyConfigInput | null | undefined;
  tagSchema: TagSchemaInput;
  tagsPerEntry: number;
};

export type TagSchemaInput = {
  dataSchema: unknown;
  uiSchema: unknown;
};

export type FindStudiesQueryVariables = Exact<{
  project: string | number;
}>;


export type FindStudiesQuery = { findStudies: Array<{ _id: string, name: string, description: string, instructions: string, project: string, tagsPerEntry: number, tagSchema: { dataSchema: unknown, uiSchema: unknown }, studyConfig: { disableSameUserEntryTagging: boolean | null, sortByEntryID: boolean | null, disableClear: boolean | null, showPriorCue: boolean | null } | null }> };

export type DeleteStudyMutationVariables = Exact<{
  study: string | number;
}>;


export type DeleteStudyMutation = { deleteStudy: boolean };

export type CreateStudyMutationVariables = Exact<{
  study: Types.StudyCreate;
}>;


export type CreateStudyMutation = { createStudy: { _id: string, name: string, description: string, instructions: string, project: string, tagsPerEntry: number, tagSchema: { dataSchema: unknown, uiSchema: unknown } } };

export type StudyExistsQueryVariables = Exact<{
  name: string;
  project: string | number;
}>;


export type StudyExistsQuery = { studyExists: boolean };

export type GetStudyDownloadsQueryVariables = Exact<{
  study: string | number;
}>;


export type GetStudyDownloadsQuery = { getStudyDownloads: Array<{ _id: string, date: unknown, status: string, entryZip: string, tagCSV: string, taggedEntries: string, userCSV: string | null, study: { _id: string, name: string, description: string, instructions: string, project: string, tagsPerEntry: number, tagSchema: { dataSchema: unknown, uiSchema: unknown } } }> };

export type CreateStudyDownloadMutationVariables = Exact<{
  downloadRequest: Types.CreateStudyDownloadRequest;
  textOnly: boolean;
}>;


export type CreateStudyDownloadMutation = { createStudyDownload: { _id: string, status: string, date: unknown } };


export const FindStudiesDocument = gql`
    query findStudies($project: ID!) {
  findStudies(project: $project) {
    _id
    name
    description
    instructions
    project
    tagsPerEntry
    tagSchema {
      dataSchema
      uiSchema
    }
    studyConfig {
      disableSameUserEntryTagging
      sortByEntryID
      disableClear
      showPriorCue
    }
  }
}
    `;

/**
 * __useFindStudiesQuery__
 *
 * To run a query within a React component, call `useFindStudiesQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindStudiesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindStudiesQuery({
 *   variables: {
 *      project: // value for 'project'
 *   },
 * });
 */
export function useFindStudiesQuery(baseOptions: Apollo.QueryHookOptions<FindStudiesQuery, FindStudiesQueryVariables> & ({ variables: FindStudiesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindStudiesQuery, FindStudiesQueryVariables>(FindStudiesDocument, options);
      }
export function useFindStudiesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindStudiesQuery, FindStudiesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindStudiesQuery, FindStudiesQueryVariables>(FindStudiesDocument, options);
        }
// @ts-ignore
export function useFindStudiesSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindStudiesQuery, FindStudiesQueryVariables>): Apollo.UseSuspenseQueryResult<FindStudiesQuery, FindStudiesQueryVariables>;
export function useFindStudiesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindStudiesQuery, FindStudiesQueryVariables>): Apollo.UseSuspenseQueryResult<FindStudiesQuery | undefined, FindStudiesQueryVariables>;
export function useFindStudiesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindStudiesQuery, FindStudiesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindStudiesQuery, FindStudiesQueryVariables>(FindStudiesDocument, options);
        }
export type FindStudiesQueryHookResult = ReturnType<typeof useFindStudiesQuery>;
export type FindStudiesLazyQueryHookResult = ReturnType<typeof useFindStudiesLazyQuery>;
export type FindStudiesSuspenseQueryHookResult = ReturnType<typeof useFindStudiesSuspenseQuery>;
export type FindStudiesQueryResult = Apollo.QueryResult<FindStudiesQuery, FindStudiesQueryVariables>;
export const DeleteStudyDocument = gql`
    mutation deleteStudy($study: ID!) {
  deleteStudy(study: $study)
}
    `;
export type DeleteStudyMutationFn = Apollo.MutationFunction<DeleteStudyMutation, DeleteStudyMutationVariables>;

/**
 * __useDeleteStudyMutation__
 *
 * To run a mutation, you first call `useDeleteStudyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteStudyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteStudyMutation, { data, loading, error }] = useDeleteStudyMutation({
 *   variables: {
 *      study: // value for 'study'
 *   },
 * });
 */
export function useDeleteStudyMutation(baseOptions?: Apollo.MutationHookOptions<DeleteStudyMutation, DeleteStudyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteStudyMutation, DeleteStudyMutationVariables>(DeleteStudyDocument, options);
      }
export type DeleteStudyMutationHookResult = ReturnType<typeof useDeleteStudyMutation>;
export type DeleteStudyMutationResult = Apollo.MutationResult<DeleteStudyMutation>;
export type DeleteStudyMutationOptions = Apollo.BaseMutationOptions<DeleteStudyMutation, DeleteStudyMutationVariables>;
export const CreateStudyDocument = gql`
    mutation createStudy($study: StudyCreate!) {
  createStudy(study: $study) {
    _id
    name
    description
    instructions
    project
    tagsPerEntry
    tagSchema {
      dataSchema
      uiSchema
    }
  }
}
    `;
export type CreateStudyMutationFn = Apollo.MutationFunction<CreateStudyMutation, CreateStudyMutationVariables>;

/**
 * __useCreateStudyMutation__
 *
 * To run a mutation, you first call `useCreateStudyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStudyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStudyMutation, { data, loading, error }] = useCreateStudyMutation({
 *   variables: {
 *      study: // value for 'study'
 *   },
 * });
 */
export function useCreateStudyMutation(baseOptions?: Apollo.MutationHookOptions<CreateStudyMutation, CreateStudyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStudyMutation, CreateStudyMutationVariables>(CreateStudyDocument, options);
      }
export type CreateStudyMutationHookResult = ReturnType<typeof useCreateStudyMutation>;
export type CreateStudyMutationResult = Apollo.MutationResult<CreateStudyMutation>;
export type CreateStudyMutationOptions = Apollo.BaseMutationOptions<CreateStudyMutation, CreateStudyMutationVariables>;
export const StudyExistsDocument = gql`
    query studyExists($name: String!, $project: ID!) {
  studyExists(name: $name, project: $project)
}
    `;

/**
 * __useStudyExistsQuery__
 *
 * To run a query within a React component, call `useStudyExistsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStudyExistsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStudyExistsQuery({
 *   variables: {
 *      name: // value for 'name'
 *      project: // value for 'project'
 *   },
 * });
 */
export function useStudyExistsQuery(baseOptions: Apollo.QueryHookOptions<StudyExistsQuery, StudyExistsQueryVariables> & ({ variables: StudyExistsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StudyExistsQuery, StudyExistsQueryVariables>(StudyExistsDocument, options);
      }
export function useStudyExistsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StudyExistsQuery, StudyExistsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StudyExistsQuery, StudyExistsQueryVariables>(StudyExistsDocument, options);
        }
// @ts-ignore
export function useStudyExistsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<StudyExistsQuery, StudyExistsQueryVariables>): Apollo.UseSuspenseQueryResult<StudyExistsQuery, StudyExistsQueryVariables>;
export function useStudyExistsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StudyExistsQuery, StudyExistsQueryVariables>): Apollo.UseSuspenseQueryResult<StudyExistsQuery | undefined, StudyExistsQueryVariables>;
export function useStudyExistsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<StudyExistsQuery, StudyExistsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<StudyExistsQuery, StudyExistsQueryVariables>(StudyExistsDocument, options);
        }
export type StudyExistsQueryHookResult = ReturnType<typeof useStudyExistsQuery>;
export type StudyExistsLazyQueryHookResult = ReturnType<typeof useStudyExistsLazyQuery>;
export type StudyExistsSuspenseQueryHookResult = ReturnType<typeof useStudyExistsSuspenseQuery>;
export type StudyExistsQueryResult = Apollo.QueryResult<StudyExistsQuery, StudyExistsQueryVariables>;
export const GetStudyDownloadsDocument = gql`
    query getStudyDownloads($study: ID!) {
  getStudyDownloads(study: $study) {
    _id
    date
    status
    entryZip
    tagCSV
    taggedEntries
    userCSV
    study {
      _id
      name
      description
      instructions
      project
      tagsPerEntry
      tagSchema {
        dataSchema
        uiSchema
      }
    }
  }
}
    `;

/**
 * __useGetStudyDownloadsQuery__
 *
 * To run a query within a React component, call `useGetStudyDownloadsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStudyDownloadsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStudyDownloadsQuery({
 *   variables: {
 *      study: // value for 'study'
 *   },
 * });
 */
export function useGetStudyDownloadsQuery(baseOptions: Apollo.QueryHookOptions<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables> & ({ variables: GetStudyDownloadsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>(GetStudyDownloadsDocument, options);
      }
export function useGetStudyDownloadsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>(GetStudyDownloadsDocument, options);
        }
// @ts-ignore
export function useGetStudyDownloadsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>): Apollo.UseSuspenseQueryResult<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>;
export function useGetStudyDownloadsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>): Apollo.UseSuspenseQueryResult<GetStudyDownloadsQuery | undefined, GetStudyDownloadsQueryVariables>;
export function useGetStudyDownloadsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>(GetStudyDownloadsDocument, options);
        }
export type GetStudyDownloadsQueryHookResult = ReturnType<typeof useGetStudyDownloadsQuery>;
export type GetStudyDownloadsLazyQueryHookResult = ReturnType<typeof useGetStudyDownloadsLazyQuery>;
export type GetStudyDownloadsSuspenseQueryHookResult = ReturnType<typeof useGetStudyDownloadsSuspenseQuery>;
export type GetStudyDownloadsQueryResult = Apollo.QueryResult<GetStudyDownloadsQuery, GetStudyDownloadsQueryVariables>;
export const CreateStudyDownloadDocument = gql`
    mutation createStudyDownload($downloadRequest: CreateStudyDownloadRequest!, $textOnly: Boolean!) {
  createStudyDownload(downloadRequest: $downloadRequest, textOnly: $textOnly) {
    _id
    status
    date
  }
}
    `;
export type CreateStudyDownloadMutationFn = Apollo.MutationFunction<CreateStudyDownloadMutation, CreateStudyDownloadMutationVariables>;

/**
 * __useCreateStudyDownloadMutation__
 *
 * To run a mutation, you first call `useCreateStudyDownloadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStudyDownloadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStudyDownloadMutation, { data, loading, error }] = useCreateStudyDownloadMutation({
 *   variables: {
 *      downloadRequest: // value for 'downloadRequest'
 *      textOnly: // value for 'textOnly'
 *   },
 * });
 */
export function useCreateStudyDownloadMutation(baseOptions?: Apollo.MutationHookOptions<CreateStudyDownloadMutation, CreateStudyDownloadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStudyDownloadMutation, CreateStudyDownloadMutationVariables>(CreateStudyDownloadDocument, options);
      }
export type CreateStudyDownloadMutationHookResult = ReturnType<typeof useCreateStudyDownloadMutation>;
export type CreateStudyDownloadMutationResult = Apollo.MutationResult<CreateStudyDownloadMutation>;
export type CreateStudyDownloadMutationOptions = Apollo.BaseMutationOptions<CreateStudyDownloadMutation, CreateStudyDownloadMutationVariables>;