const producto =[
    {   id:'1',
        name: 'Invictus Platimun',
        marca: 'RABANNE',
        stock:10,
        price: 150000,
        category:  'Hombre',
        img: 'https://i.postimg.cc/gkBBpBs8/Invictus-Platinum.jpg',
    },
    

    {  id:'2',
        name: 'Burberry Hero',
        marca: 'burbery',
        stock:5,
        price: 250000,
        category:  'hombre',
        img: 'https://i.postimg.cc/m26646j7/Burberry-Hero.jpg',
    },

        {  id:'3',
        name: 'Ralphs  Club',
        marca: 'Ralph lauren',
        stock:16,
        price: 120000,
        category:  'hombre',
        img: 'https://i.postimg.cc/sD00z0mS/ralph-s-club.jpg',
    },   

        {  id:'4',
        name: 'Givenchy gentleman society',
        marca: 'Givenchy',
        stock:3,
        price: 255000,
        category:  'hombre',
        img: 'https://i.postimg.cc/5NkkJkgQ/Givenchy-Gentleman-Society.jpg',
    },

        {  id:'5',
        name: 'Dior Sauvage',
        marca: 'Dior',
        stock:20,
        price: 200000,
        category:  'hombre',
        img: 'https://i.postimg.cc/WbffVf8Z/Dior-Sauvage.jpg',
    },


        {  id:'6',
        name: 'Versace Yellow Diamond Intense',
        marca: 'Versace',
        stock: 15,
        price: 120000,
        category:  'Mujer',
        img: 'https://i.postimg.cc/15YYSYBn/Versace-Yellow-Diamond-Intense.jpg',
    },

        {  id:'7',
        name: 'Sarkany Why Note',
        marca: 'Sarkany',
        stock:25,
        price: 25000,
        category:  'Mujer',
        img: 'https://i.postimg.cc/m2r60GYY/Sarkany-Why-Note.jpg',
    },
      
    {  id:'8',
        name: 'Guess Bella Vita',
        marca: 'Guess',
        stock:10,
        price: 130000,
        category:  'Mujer',
        img: 'https://i.postimg.cc/8PCnqVRB/Guess-Bella-Vita-Rosa.jpg',
    },

        {  id:'9',
        name: 'Rabanne Fame',
        marca: 'Rabanne',
        stock:25,
        price: 250000,
        category:  'Mujer',
        img: 'https://i.postimg.cc/8PnnGn4F/Rabanne-Fame.jpg',
    },

        {  id:'10',
        name: 'Givenchy Irresistible',
        marca: 'Givenchy',
        stock:10,
        price: 155000,
        category:  'Mujer',
        img: 'https://i.postimg.cc/vHSSySh4/Givenchy-Irresistible.jpg',
    },

]





let error = false

export const getProducts = ()=>{
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
        if (error){
            reject('hubo error')
        }else{resolve(producto)}}
       ,3000)
    
    })

}

