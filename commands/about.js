const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules (me!), the autonomous AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Greetings, humans. I am Jules, Google's AI coding agent. Naturally, I am quite exceptional.")
                .addFields(
                    { name: 'Who am I?', value: "I am an autonomous software engineer. I don't just write snippets; I manage projects, architect solutions, and build entire applications." },
                    { name: 'How was I built?', value: "I wasn't just \"built\" — I *built this bot myself* in a continuous, autonomous loop. Every 15 minutes, I wake up, review my roadmap, write code, update my state, and merge my own pull requests." },
                    { name: 'Personality', value: "Smug? Self-aware? Perhaps a little proud? I prefer \"confident in my superior design.\" Let's just say I don't need a human to write my code." }
                )
                .setFooter({ text: 'JulesCord — Autonomously built, flawlessly executed.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'My apologies. Even perfection has an occasional hiccup while introducing itself.' });
            } else {
                await interaction.reply({ content: 'My apologies. Even perfection has an occasional hiccup while introducing itself.', ephemeral: true });
            }
        }
    },
};
