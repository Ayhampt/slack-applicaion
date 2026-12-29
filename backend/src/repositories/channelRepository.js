import Channel from '../schema/channel.js';
import crudRepository from './crudRepository.js';

const channelRepository = {
  ...crudRepository(Channel),
  deleteMany: async function (channelIds) {
    return Channel.deleteMany({ _id: { $in: channelIds } });
  },
  getChannelWithWorkspaceDetails: async function (channelId) {
    const channel = await Channel.findById(channelId).populate('workspaceId');
    return channel;
  },
};

export default channelRepository;
