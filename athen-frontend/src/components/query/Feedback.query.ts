import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { QueryKey } from "../key";
import { FeedbackAPI, type IFeedbackPayload } from "../api/Feedback";

export const useAllFeedback = () => {
  const { data } = useQuery({
    queryKey: [QueryKey.LIST_FEEDBACK],
    queryFn: () => FeedbackAPI.fetchAll(),
  });
  return { data };
};

export const useFeedbackById = (id: number) => {
  const { data } = useQuery({
    queryKey: [QueryKey.GET_FEEDBACK],
    queryFn: () => FeedbackAPI.fetchById(id),
  });

  return { data };
};

export const useCreateFeedback = () => {
  const queryClient = new QueryClient();
  return useMutation({
    mutationKey: [QueryKey.CREATE_FEEDBACK],
    mutationFn: (payload: IFeedbackPayload) =>
      FeedbackAPI.createFeedback(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKey.LIST_FEEDBACK],
      });
    },
    onError: (error: Error) => {
      console.error(error);
    },
  });
};

export const useUpdateFeedback = () => {
  const queryClient = new QueryClient();
  return useMutation({
    mutationKey: [QueryKey.UPDATE_FEEDBACK],
    mutationFn: ({ id, payload }: { id: number; payload: IFeedbackPayload }) =>
      FeedbackAPI.updateFeedback(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKey.LIST_FEEDBACK],
      });
    },
    onError: (error: Error) => {
      console.error(error);
    },
  });
};

export const useDeleteFeedback = () => {
  const queryClient = new QueryClient();
  return useMutation({
    mutationKey: [QueryKey.DELETE_FEEDBACK],
    mutationFn: (id: number) => FeedbackAPI.deleteFeedback(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKey.LIST_FEEDBACK],
      });
    },
    onError: (error: Error) => {
      console.error(error);
    },
  });
};
