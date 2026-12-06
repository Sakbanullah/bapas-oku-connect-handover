type ProfileHeroProps = {
  title: string;
};

const ProfileHero = ({ title }: ProfileHeroProps) => {
  return (
    <section className="pt-24 md:pt-28 pb-14 md:pb-20 bg-gradient-to-r from-navy-dark via-navy to-navy-light">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{title}</h1>
      </div>
    </section>
  );
};

export default ProfileHero;
