
CREATE TABLE public.gallery_photos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery photos"
ON public.gallery_photos FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated users can manage gallery photos"
ON public.gallery_photos FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Insert 30 gallery photos
INSERT INTO public.gallery_photos (title, description, image_url, category, display_order) VALUES
('Gond Art Painting', 'Traditional Gond art featuring vibrant natural motifs from Madhya Pradesh', 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&h=400&fit=crop', 'art', 1),
('Tribal Village Life', 'A serene tribal village with traditional mud houses and thatched roofs', 'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=600&h=400&fit=crop', 'village', 2),
('Festival Dance', 'Tribal dancers performing during a harvest celebration', 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=600&h=400&fit=crop', 'festival', 3),
('Traditional Portrait', 'A tribal woman adorned with traditional silver jewelry', 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&h=400&fit=crop', 'portrait', 4),
('Handwoven Textiles', 'Intricate handwoven fabrics with tribal geometric patterns', 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop', 'craft', 5),
('Forest Dwelling', 'Dense forest region home to tribal communities', 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=600&h=400&fit=crop', 'nature', 6),
('Pottery Craft', 'Traditional tribal pottery techniques passed through generations', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=400&fit=crop', 'craft', 7),
('Tribal Jewelry', 'Ornate silver and bead tribal jewelry collection', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop', 'ornaments', 8),
('Bamboo Crafts', 'Skilled bamboo weaving by tribal artisans', 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop', 'craft', 9),
('Naga Warriors', 'Traditional Naga warrior costumes with feathered headgear', 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600&h=400&fit=crop', 'portrait', 10),
('Mountain Village', 'Remote tribal settlement in the northeastern hills', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop', 'village', 11),
('Harvest Festival', 'Community gathering during annual harvest celebrations', 'https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=600&h=400&fit=crop', 'festival', 12),
('Tribal Dance Ritual', 'Sacred dance ritual performed during full moon', 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=600&h=400&fit=crop', 'festival', 13),
('Warli Art', 'White Warli paintings on terracotta walls depicting daily life', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=400&fit=crop', 'art', 14),
('Tribal Cuisine', 'Traditional tribal food preparation using forest produce', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop', 'food', 15),
('River Bathing', 'Tribal community at a sacred river for rituals', 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop', 'nature', 16),
('Weaving Tradition', 'Tribal women weaving colorful fabrics on handlooms', 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop', 'craft', 17),
('Sacred Grove', 'A protected forest grove considered sacred by tribal communities', 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=400&fit=crop', 'nature', 18),
('Tribal Children', 'Children of tribal communities attending a local school', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop', 'portrait', 19),
('Drum Making', 'Crafting traditional tribal drums from hollowed wood', 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&h=400&fit=crop', 'craft', 20),
('Festival Bonfire', 'Community bonfire during a tribal spring festival', 'https://images.unsplash.com/photo-1475738972911-5b44ce984d50?w=600&h=400&fit=crop', 'festival', 21),
('Tribal Market', 'Weekly tribal market where communities trade forest produce', 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&h=400&fit=crop', 'village', 22),
('Beaded Necklaces', 'Colorful beaded necklaces crafted by tribal women', 'https://images.unsplash.com/photo-1515562141589-67f0d569b6e5?w=600&h=400&fit=crop', 'ornaments', 23),
('Hill Tribe Settlement', 'A picturesque tribal settlement in rolling hills', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop', 'village', 24),
('Traditional Cooking', 'Food being prepared on traditional clay stoves', 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop', 'food', 25),
('Tribal Elders', 'Respected elders sharing oral traditions with youth', 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=600&h=400&fit=crop', 'portrait', 26),
('Dokra Casting', 'Lost-wax metal casting technique by tribal artisans', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop', 'craft', 27),
('Millet Fields', 'Tribal farming of traditional millet crops', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop', 'nature', 28),
('Flower Ornaments', 'Fresh flower arrangements used as tribal adornments', 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600&h=400&fit=crop', 'ornaments', 29),
('Community Gathering', 'Tribal communities gathered for a regional cultural event', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop', 'village', 30);
