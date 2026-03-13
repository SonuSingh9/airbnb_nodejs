const Favourite = require('../models/favourite');
const Home = require('../models/home')

exports.getIndex = (req, res, next) => {
    Home.fetchAll((registeredHome) => 
    res.render('store/index', {registeredHome, pageTitle:'airbnb Homes'}));
}

exports.getHomes = (req, res, next) => {
    Home.fetchAll((registeredHome) => 
    res.render('store/home-list', {registeredHome, pageTitle:'Homes List'}));
}

exports.getBookings = (req, res, next) => {
    // Home.fetchAll((registeredHome) => 
    res.render('store/booking', {pageTitle:'My Bookings'});
}

exports.getFavouriteList = (req, res, next) => {
    Favourite.getFavourite(favourite => {
  Home.fetchAll((registeredHome) => {
    const favouriteHomes = registeredHome.filter(home => favourite.includes(home.id))
    res.render('store/favourite_list', {
        favouriteHomes: favouriteHomes,  
        pageTitle:'airbnb Homes'})})
    }
)
}

exports.postAddToFavourite = (req, res, next) => {
    console.log("Came to add to favourite", req.body);
    Favourite.addToFavourite(req.body.id, error => {
        if(error){
            console.log("Error while marking favourite", error);
        }
        res.redirect("/favourite");
    });
}

exports.postRemoveFromFavourite = (req, res, next) => {
    const homeId = req.params.homeId;
    Favourite.deleteById(homeId, error => {
        if(error){
            console.log("Error while removing from favourite",
                error
            )
        }
        res.redirect("/favourite");
    })
}
 

exports.getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;
    // console.log("At home details page:", homeId);
    Home.findById(homeId, home => {
         if(!home){
            console.log("Home not found");
            res.redirect("/home");
         }else{
          console.log("Home details found:", home);
            res.render('store/home_detail', {
                home:home,
                pageTitle: "Home Details"})  
         }
    })
}



