const Cart = require("../models/cart");


const createCart = async (req, res, next) => {
    try {
        const doc = await Cart.create(req.body)
        res.status(201).json(
            {
                success: true,
                result: doc
            }
        )
    } catch (error) {
        next(error)
    }
}
const findAll = async (req, res, next) => {
    try {
       
        let queryObj = {};

        // ១. Logic សម្រាប់ Search (ស្វែងរកក្នុង Field 'name' ឬ 'location')
        if (req.query.search) {
            queryObj.$or = [
                { name: { $regex: req.query.search, $options: "i" } },
                { location: { $regex: req.query.search, $options: "i" } }
            ];
        }
        // ហៅទិន្នន័យពី Database ទៅតាមលក្ខខណ្ឌក្នុង queryObj
        const doc = await Cart.find(queryObj);

        res.status(200).json({
            success: true,
            count: doc.length, // បន្ថែម count ដើម្បីដឹងថាឃើញទិន្នន័យប៉ុន្មាន
            result: doc
        });
    } catch (error) {
        next(error);
    }
};
const findById = async (req, res, next) => {
    try {
        const id = req.params.id
        const doc = await Cart.findById(id)
        if (!doc) {
            return res.status(404).json({
                success: true,
                message: "not have in database"
            });
        }
        res.status(201).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error)
    }
}
const update = async (req, res, next) => {
    try {
        const id = req.params.id
        const doc = await Cart.findByIdAndUpdate(id, req.body, {
            returnDocument: 'after',
            runValidators: true
        })
        if (!doc) {
            return res.status(404).json({
                success: true,
                message: "not have in database"
            });
        }
        res.status(200).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error)
    }
}
const remove = async (req, res, next) => {
    try {
        const id = req.params.id
        const doc = await Cart.findByIdAndDelete(id)
        if (!doc) {
            return res.status(404).json({
                success: true,
                message: "not have in database"
            });
        }
        res.status(200).json({
            success: true,
            message: "delete successfully"
        });
    } catch (error) {
        next(error)
    }
}


module.exports = {
    createCart,
    findAll,
    findById,
    update,
    remove
}