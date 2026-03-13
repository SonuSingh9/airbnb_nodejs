const fs = require('fs')
const path = require('path')
const rootDir = require('../utils/pathUtil');
const Favourite = require('./favourite');

// let registeredHome = [];
const homeDataPath = path.join(rootDir, 'data', 'home.json');

module.exports = class Home{
    constructor(houseName, price, location, rating, photoUrl){
        this.houseName = houseName;
        this.price = price;
        this.location = location;
        this.rating = rating;
        this.photoUrl = photoUrl
    }
    saveAll(){
        Home.fetchAll((registeredHome) => {
            if(this.id){ // edit home case
                registeredHome = registeredHome.map(home => {
                    if(home.id === this.id){
                        return this
                    }
                    return home;
                })
            }else{ // add home case
            this.id = Math.random().toString();
            registeredHome.push(this);
            }
             
        fs.writeFile(homeDataPath, JSON.stringify(registeredHome), error => {
            console.log('File writing Concluded', error)
        })
        }); 
    }

    static fetchAll(callback){
        fs.readFile(homeDataPath, (err, data) => {
            // console.log("file Read:", err, data);
            if(!err){
               callback(JSON.parse(data));
            }else{
            callback([]);
            }
        })
    }

    static findById(homeId, callback){
        this.fetchAll(homes => {
            const homefound = homes.find(home => home.id === homeId);
            callback(homefound);
        })
    }

       static deleteById(homeId, callback){
        this.fetchAll(homes => {
            homes = homes.filter(home => home.id !== homeId);
            fs.writeFile(homeDataPath, JSON.stringify(homes), error => {
                Favourite.deleteById(homeId, callback)
            }
            );
        })
    }
}