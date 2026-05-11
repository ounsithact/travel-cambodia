const Place = require("../models/place.model")
const { populate } = require("../models/User.model")

const createPlace = async (req, res, next) => {
    try {
        const doc = await Place.create(req.body)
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
        // បង្កើត Object ទំនេរមួយសម្រាប់ទុកលក្ខខណ្ឌស្វែងរក
        let queryObj = {};

        // ១. Logic សម្រាប់ Search (ស្វែងរកក្នុង Field 'name' ឬ 'location')
        if (req.query.search) {
            queryObj.$or = [
                { name: { $regex: req.query.search, $options: "i" } },
                { location: { $regex: req.query.search, $options: "i" } }
            ];
        }

        // ២. Logic សម្រាប់ Filter តាម Category (ឧទាហរណ៍៖ ធម្មជាតិ, វប្បធម៌)
        if (req.query.category) {
            queryObj.category = req.query.category;
        }

        // ហៅទិន្នន័យពី Database ទៅតាមលក្ខខណ្ឌក្នុង queryObj
        const doc = await Place.find(queryObj).populate({
            path: "cart",
            select: "image location addedAt"
        });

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
        const doc = await Place.findById(id).populate({
            path: "cart",
            select: "image location addedAt"
        })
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
        const doc = await Place.findByIdAndUpdate(id, req.body, {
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
        const doc = await Place.findByIdAndDelete(id)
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
    createPlace,
    findAll,
    findById,
    update,
    remove
}