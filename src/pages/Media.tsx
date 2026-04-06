/* Media Page
  Photo Gallery, Video Gallery, Documentaries in grid format
*/

import Layout from "@/components/Layout";
import { useState } from "react";
import { Play, Image as ImageIcon, Film, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";

/* Sample media data */
const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400",
    title: "Easter Mass 2025",
    category: "Events",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400",
    title: "Bishops Annual Meeting",
    category: "Conferences",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400",
    title: "Catholic School Graduation",
    category: "Education",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400",
    title: "Healthcare Outreach",
    category: "Health",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400",
    title: "Community Support Program",
    category: "Social",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=400",
    title: "Youth Conference 2025",
    category: "Youth",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=400",
    title: "Christmas Celebration",
    category: "Events",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 19,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
  {
    id: 20,
    src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400",
    title: "Volunteer Activities",
    category: "Social",
  },
];

const videos = [
  {
    id: 1,
    thumbnail:
      "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=400",
    title: "GCBC Year in Review 2025",
    duration: "12:30",
  },
  {
    id: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=400",
    title: "Bishop's Christmas Message",
    duration: "8:45",
  },
  {
    id: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1560439514-4e9645039924?w=400",
    title: "Youth Day Highlights",
    duration: "15:20",
  },
  {
    id: 4,
    thumbnail:
      "https://images.unsplash.com/photo-1529390079861-591f3ee29b78?w=400",
    title: "Education Initiative Launch",
    duration: "6:15",
  },
  {
    id: 5,
    thumbnail:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400",
    title: "Healthcare Mission Trip",
    duration: "10:00",
  },
  {
    id: 6,
    thumbnail:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400",
    title: "Ordination Ceremony 2025",
    duration: "45:00",
  },
];

const documentaries = [
  {
    id: 1,
    thumbnail:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
    title: "100 Years of Faith: Catholic Church in Ghana",
    duration: "58:00",
  },
  {
    id: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400",
    title: "Serving the Marginalized",
    duration: "42:30",
  },
  {
    id: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=400",
    title: "Building Tomorrow: Catholic Education",
    duration: "35:15",
  },
];

const Media = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Layout>
      {/* Page Header - Reduced padding on mobile */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center px-4">
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-3 md:mb-4">
            Media Gallery
          </h1>
          <p className="text-base md:text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Explore photos, videos, and documentaries from our events and
            activities.
          </p>
        </div>
      </section>

      {/* Media Tabs */}
      <section className="py-8 md:py-12">
        <div className="container px-4 md:px-8">
          <Tabs defaultValue="photos" className="w-full">
            {/* Scrollable Tabs List for Mobile */}
            <div className="overflow-x-auto pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              <TabsList className="inline-flex w-auto md:w-full justify-start md:justify-center gap-2 mb-4 bg-transparent h-auto p-1">
                
                  <TabsTrigger
                    id="photos"
                    value="photos"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 md:px-6 md:py-3 gap-2 flex-shrink-0"
                  >
                    <ImageIcon className="w-4 h-4" />
                    Photo Gallery
                  </TabsTrigger>

                <TabsTrigger
                  id="videos"
                  value="videos"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 md:px-6 md:py-3 gap-2 flex-shrink-0"
                >
                  <Play className="w-4 h-4" />
                  Video Gallery
                </TabsTrigger>
                <TabsTrigger
                  id="documentaries"
                  value="documentaries"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 md:px-6 md:py-3 gap-2 flex-shrink-0"
                >
                  <Film className="w-4 h-4" />
                  Documentaries
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Photo Gallery split into two sections with headings */}
            <section id="photos">
              <TabsContent value="photos" className="mt-0 space-y-10">
                {/* SPI National Forum Section */}
                <div>
                  <div className="relative my-8 md:my-10">
                    <div className="border-t border-border mb-6 opacity-60"></div>
                    <h2 className="text-2xl md:text-3xl font-bold text-center">SPI National Forum</h2>
                    <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {photos
                      .filter((_, idx) => idx % 2 === 0)
                      .map((photo) => (
                        <div
                          key={photo.id}
                          className="relative overflow-hidden rounded-xl cursor-pointer group aspect-square sm:aspect-[4/3]"
                          onClick={() => setSelectedImage(photo.src)}
                        >
                          <img
                            src={photo.src}
                            alt={photo.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <div>
                              <h3 className="text-white font-medium text-sm">{photo.title}</h3>
                              <p className="text-white/70 text-xs">{photo.category}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Election Observation Section */}
                <div>
                  <div className="relative my-8 md:my-10">
                    <div className="border-t border-border mb-6 opacity-60"></div>
                    <h2 className="text-2xl md:text-3xl font-bold text-center">Election Observation</h2>
                    <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {photos
                      .filter((_, idx) => idx % 2 === 1)
                      .map((photo) => (
                        <div
                          key={photo.id}
                          className="relative overflow-hidden rounded-xl cursor-pointer group aspect-square sm:aspect-[4/3]"
                          onClick={() => setSelectedImage(photo.src)}
                        >
                          <img
                            src={photo.src}
                            alt={photo.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <div>
                              <h3 className="text-white font-medium text-sm">{photo.title}</h3>
                              <p className="text-white/70 text-xs">{photo.category}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </TabsContent>
            </section>

            {/* Video Gallery Grid */}
            <section id="videos">
              <TabsContent value="videos" className="mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {videos.map((video) => (
                    <div
                      key={video.id}
                      className="relative overflow-hidden rounded-xl cursor-pointer group aspect-video"
                    >
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                        <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform border border-white/30">
                          <Play
                            className="w-6 h-6 md:w-8 md:h-8 text-white ml-1"
                            fill="currentColor"
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-white font-medium text-sm line-clamp-2 mb-1">
                          {video.title}
                        </h3>
                        <p className="text-white/70 text-xs flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          {video.duration}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </section>

            {/* Documentaries Grid */}
            <section id="documentaries">
              <TabsContent value="documentaries" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {documentaries.map((doc) => (
                    <div
                      key={doc.id}
                      className="relative overflow-hidden rounded-xl cursor-pointer group aspect-video shadow-lg"
                    >
                      <img
                        src={doc.thumbnail}
                        alt={doc.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                          <Play
                            className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1"
                            fill="currentColor"
                          />
                        </div>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] uppercase font-bold tracking-wider bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded">
                          Documentary
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                        <h3 className="text-white font-semibold text-base md:text-lg leading-tight mb-1">
                          {doc.title}
                        </h3>
                        <p className="text-white/70 text-sm">{doc.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </section>
          </Tabs>
        </div>
      </section>

      {/* Image Lightbox Dialog - Improved close button position */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-5xl p-0 bg-transparent border-0 shadow-none">
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 md:top-4 md:right-4 z-50 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-colors border border-white/20"
            >
              <X className="w-6 h-6" />
              <span className="sr-only">Close</span>
            </button>
            {selectedImage && (
              <img
                src={selectedImage.replace("w=400", "w=1200")}
                alt="Gallery image"
                className="w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Media;
