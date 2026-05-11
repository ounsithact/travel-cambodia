const User = require("../models/User.model");

const createUser = async (req, res, next) => {
    try {
        const doc = await User.create(req.body);
        console.log(doc);
        res.status(201).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error);
    }
};

const findAllUser = async (req, res, next) => {
    try {
        const doc = await User.find()
        res.status(200).json({
            success: true,
            result: doc
        });
    } catch (error) {
        next(error)
    }
}

const findById = async (req, res, next) => {
    try {
        const id = req.params.id
        const doc = await User.findById(id)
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
        const doc = await User.findByIdAndUpdate(id, req.body, {
            returnDocument: 'after',
            runValidators:true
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
        const doc = await User.findByIdAndDelete(id)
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
    createUser,
    findAllUser,
    findById,
    update,
    remove
}