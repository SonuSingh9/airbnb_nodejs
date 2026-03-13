const fs = require('fs')
const path = require('path')
const rootDir = require('../utils/pathUtil')

// let registeredHome = [];
const favouriteDataPath = path.join(rootDir, 'data', 'favourite.json');

module.exports = class Favourite{
    
    static addToFavourite(homeId, callback){
        Favourite.getFavourite((favourite) => {
            if(favourite.includes(homeId)){
                callback("Home is already marked favourite");
            }else{
                favourite.push(homeId);
                fs.writeFile(favouriteDataPath, JSON.stringify(favourite), callback)
            }
        })
    }

    static getFavourite(callback){
        fs.readFile(favouriteDataPath, (err, data) => {
            // console.log("file Read:", err, data);
            if(!err){
                callback(JSON.parse(data));
            }else{
                callback([]);
            }
        })
    }

      static deleteById(delHomeId, callback){
        Favourite.getFavourite(homeIds => {
            homeIds = homeIds.filter(homeId => delHomeId !== homeId);
            fs.writeFile(favouriteDataPath, JSON.stringify(homeIds),
            callback);
        })
    }
}