export default function crudRepository(model) {
  return {
    // Create a new document
    create: async (data) => {
      const newDoc = await model.create(data);
      return newDoc;
    },

    // Get all documents
    getAll: async () => {
      const docs = await model.find();
      return docs;
    },

    findOne: (query) => model.findOne(query),

    // Get document by ID
    getById: async (id) => {
      const doc = await model.findById(id);
      return doc;
    },

    // Delete document by ID
    delete: async (id) => {
      const response = await model.findByIdAndDelete(id);
      return response;
    },

    // Update document by ID
    update: async (id, data) => {
      const updatedDoc = await model.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      });

      return updatedDoc;
    },
  };
}
