const followersServices = require('../services/followers.services');
const catchAsync = require('../utils/catchAsync');

exports.followUser = catchAsync(async (req, res, next) => {
  try {
    const follower_id = req.user.id;
    const { user_id } = req.params;
    console.log(follower_id, user_id);
    await followersServices.followUser(follower_id, user_id);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.getFolloweds = catchAsync(async (req, res, next) => {
    try {
        const follower_id = req.user.id;
        console.log(follower_id);
        const followeds = await followersServices.getFolloweds(follower_id);
        const followedsLength = followeds.length;
        return res.json({
            followedsLength,
            followeds
        });
    } catch (error) {
        throw error;
    }
})
