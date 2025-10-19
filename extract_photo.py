import fitz  # PyMuPDF
import io
from PIL import Image

def extract_photo_from_pdf(pdf_path, output_path='photo.jpg'):
    """Extract the photo from the resume PDF"""
    try:
        # Open the PDF
        pdf_document = fitz.open(pdf_path)

        # Get the first page
        page = pdf_document[0]

        # Get all images on the page
        image_list = page.get_images(full=True)

        if not image_list:
            print("No images found in PDF")
            return False

        # Usually the photo is the largest image
        largest_image = None
        max_size = 0

        for img_index, img in enumerate(image_list):
            xref = img[0]
            base_image = pdf_document.extract_image(xref)
            image_bytes = base_image["image"]

            # Get image size
            image = Image.open(io.BytesIO(image_bytes))
            size = image.size[0] * image.size[1]

            if size > max_size:
                max_size = size
                largest_image = image

        if largest_image:
            # Save the photo
            largest_image.save(output_path, 'JPEG', quality=95)
            print(f"Photo extracted successfully: {output_path}")
            print(f"Image size: {largest_image.size}")
            return True
        else:
            print("No suitable image found")
            return False

    except Exception as e:
        print(f"Error extracting photo: {e}")
        return False
    finally:
        if 'pdf_document' in locals():
            pdf_document.close()

if __name__ == "__main__":
    pdf_path = "Sales_Associate_Reda[1].pdf"
    extract_photo_from_pdf(pdf_path)
