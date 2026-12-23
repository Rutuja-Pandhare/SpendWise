const Trycatch = (handler)=>{
    return async(req,res,next)=>{
        try{
            await handler(req,res,next);
        }catch(error){
           if(res.headersSent){
            return next(error);
           }

           if(error.code === 11000){
            return res.status(409).json({
                message: 'User already exists'
            })
           }

           if(error.name === 'ValidationError'){
            return res.status(400).json({
                message:  "Invalid input data"
            })
           }
            console.error(error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    };
};

export default Trycatch;