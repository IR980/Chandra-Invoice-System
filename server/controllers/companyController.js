import CompanySettings from "../models/CompanySettings.js";
import cloudinary from "../config/cloudinary.js";


export const createCompany = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let logoUrl = "";

    if (req.file) {
      const uploaded = await cloudinary.uploader.upload(
        req.file.path,
        {
          folder: "company-logos",
        }
      );

      console.log("CLOUDINARY:", uploaded);

      logoUrl = uploaded.secure_url;
    }

    const company = await CompanySettings.create({
      ...req.body,
      logo: logoUrl,
    });

    res.status(201).json({
      success: true,
      company,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCompany =
  async (req, res) => {
    try {
      const company =
        await CompanySettings.findOne();

      res.json(company);
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

export const updateCompany = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let updateData = {
      ...req.body,
    };

    if (req.file) {
      console.log(
        "Uploading to Cloudinary..."
      );

      const uploaded =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder:
              "company-logos",
          }
        );

      console.log(
        "Cloudinary Response:",
        uploaded.secure_url
      );

      updateData.logo =
        uploaded.secure_url;
    }

    const company =
      await CompanySettings.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

    res.json(company);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};