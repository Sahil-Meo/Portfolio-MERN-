const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title:             { type: String, required: true, trim: true, maxlength: 150 },
    short_description: { type: String, required: true, trim: true, maxlength: 500 },
    category:          { type: String, required: true, trim: true, maxlength: 100 },
    image_url:         { type: String, required: true, trim: true },
    live_url:          { type: String, required: true, trim: true },
    github_url:        { type: String, default: '', trim: true },
    technologies: {
      type: [String],
      required: true,
      validate: [
        { validator: (v) => Array.isArray(v) && v.length > 0, msg: 'technologies must not be empty' },
        { validator: (v) => v.length <= 15, msg: 'technologies may have at most 15 items' },
      ],
    },
    sort_order: { type: Number, default: 0, min: 0 },
    is_active:  { type: Boolean, default: true },
  },
  { timestamps: true }
);

projectSchema.statics.findActive = function () {
  return this.find({ is_active: true }).sort({ sort_order: 1, createdAt: -1 });
};

projectSchema.statics.softDelete = async function (id) {
  const doc = await this.findById(id);
  if (!doc) throw new Error('Project not found');
  doc.is_active = false;
  return doc.save();
};

module.exports = mongoose.model('Project', projectSchema);
