const Competition = require('../models/competition-model');

const competitionCtrl = {};

competitionCtrl.create = async (req,res) => {
      const body = req.body;
      try {
        const competition = new Competition(body);
        await competition.save();
        res.json(competition); 
      } catch (err) {
        console.log(err);
        res.status(500).json({error:"Something went wrong!"});
      }   
}

module.exports = competitionCtrl;