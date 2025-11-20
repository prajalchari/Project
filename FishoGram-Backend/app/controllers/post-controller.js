const Post = require('../models/posts-model');

const postCtlr = {};

postCtlr.create = async (req,res) => {
    const body = req.body;
    try {
        const post = new Post(body);
        await post.save();
        
    } catch (err) {
        console.log(err);
        res.status(500).json({error:'Something went wrong!'});
    }
}

postCtlr.delete = async (req,res) =>{
    const id = req.params.id;
    try {
        const post = await Post.findbyIdAndDelete(id);
        res.json(post);

    } catch (err) {
        console.log(err);
        res.status(500).json({error:'Something went wrong!'});
    }
}

module.exports = postCtlr;