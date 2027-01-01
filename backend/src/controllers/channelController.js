import { StatusCodes } from 'http-status-codes';

import { getChannelById } from '../services/channelService.js';
import {
  customErrorResponse,
  internalErrorResponse,
  successResponse,
} from '../utils/common/response.js';
export const getChannelByIdController = async (req, res) => {
  try {
    const response = await getChannelById(req.params.channelId, req.user);
    return res
      .status(StatusCodes.OK)
      .json(successResponse(response, 'Channel fetched successfully'));
  } catch (error) {
    console.log('get channel by id controller error', error);
    if (error.statusCode) {
      return res.status(error.statusCode).json(customErrorResponse(error));
    }

    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json(internalErrorResponse(error));
  }
};
