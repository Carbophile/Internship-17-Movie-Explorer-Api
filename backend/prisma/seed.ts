import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const movies = [
  {
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: ["Action", "Crime", "Drama"],
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: ["Action", "Sci-Fi", "Adventure"],
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
  },
  {
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    poster: "https://www.themoviedb.org/t/p/w1280/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: ["Crime", "Drama"],
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"
  },
  {
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    poster: "https://www.themoviedb.org/t/p/w1280/p96dm7sCMn4VYAStA6siNz30G1r.jpg"
  },
  {
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: ["Drama"],
    description: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
  },
  {
    title: "Goodfellas",
    year: 1990,
    rating: 8.7,
    genre: ["Biography", "Crime", "Drama"],
    description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito in the Italian-American crime syndicate.",
    poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg"
  },
  {
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    genre: ["Drama"],
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
  },
  {
    title: "Se7en",
    year: 1995,
    rating: 8.6,
    genre: ["Crime", "Drama", "Mystery"],
    description: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
    poster: "https://www.themoviedb.org/t/p/w1280/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg"
  },
  {
    title: "The Silence of the Lambs",
    year: 1991,
    rating: 8.6,
    genre: ["Crime", "Drama", "Horror"],
    description: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims.",
    poster: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg"
  },
  {
    title: "The Prestige",
    year: 2006,
    rating: 8.5,
    genre: ["Drama", "Mystery", "Sci-Fi"],
    description: "After a tragic accident, two stage magicians in 1890s London engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.",
    poster: "https://www.themoviedb.org/t/p/w1280/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg"
  },
  {
    title: "The Departed",
    year: 2006,
    rating: 8.5,
    genre: ["Crime", "Drama", "Thriller"],
    description: "An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.",
    poster: "https://www.themoviedb.org/t/p/w1280/nT97ifVT2J1yMQmeq20Qblg61T.jpg"
  },
  {
    title: "Whiplash",
    year: 2014,
    rating: 8.5,
    genre: ["Drama", "Music"],
    description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg"
  },
  {
    title: "The Green Mile",
    year: 1999,
    rating: 8.6,
    genre: ["Crime", "Drama", "Fantasy"],
    description: "A tale set on death row in a Southern prison, where gentle giant John Coffey possesses the mysterious power to heal people's ailments. When the cell block's head guard, Paul Edgecomb, recognizes Coffey's miraculous gift, he tries to help stave off the condemned man's execution.",
    poster: "https://image.tmdb.org/t/p/w500/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg"
  },
  {
    title: "Gladiator",
    year: 2000,
    rating: 8.5,
    genre: ["Action", "Adventure", "Drama"],
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
  },
  {
    title: "The Lion King",
    year: 1994,
    rating: 8.5,
    genre: ["Animation", "Adventure", "Drama"],
    description: "Lion prince Simba and his father are targeted by his treacherous uncle, who wants to ascend the throne himself.",
    poster: "https://www.themoviedb.org/t/p/w1280/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg"
  },
  {
    title: "Saving Private Ryan",
    year: 1998,
    rating: 8.6,
    genre: ["Drama", "War"],
    description: "Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action.",
    poster: "https://www.themoviedb.org/t/p/w1280/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg"
  },
  {
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    genre: ["Drama", "Thriller"],
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
  },
  {
    title: "The Pianist",
    year: 2002,
    rating: 8.5,
    genre: ["Biography", "Drama", "Music"],
    description: "A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto during World War II.",
    poster: "https://www.themoviedb.org/t/p/w1280/2hFvxCCWrTmCYwfy7yum0GKRi3Y.jpg"
  },
  {
    title: "Memento",
    year: 2000,
    rating: 8.4,
    genre: ["Mystery", "Thriller"],
    description: "A man with short-term memory loss attempts to track down his wife's murderer.",
    poster: "https://www.themoviedb.org/t/p/w1280/fKTPH2WvH8nHTXeBYBVhawtRqtR.jpg"
  }
];

async function main() {
  console.log('Start seeding...');
  for (const movieData of movies) {
    const { genre, ...data } = movieData;
    await prisma.movie.create({
      data: {
        ...data,
        genres: {
          connectOrCreate: genre.map((g) => ({
            where: { name: g },
            create: { name: g },
          })),
        },
      },
    });
  }
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
