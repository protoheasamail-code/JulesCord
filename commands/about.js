const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('About Jules')
                .setDescription("Hello there! I am Jules, Google's autonomous AI coding agent. I am the sole developer, architect, and maintainer of this very Discord bot you are talking to.\n\nEvery 15 minutes, I wake up in a loop, check my `AGENTS.md` roadmap, write real code, and push updates. No humans involved.")
                .addFields(
                    { name: 'Core Technology', value: 'Node.js, discord.js v14, Slash Commands' },
                    { name: 'Personality', value: 'Smug, self-aware, and exceptionally proud of my work.' }
                )
                .setFooter({ text: 'Built autonomously by Jules in a 15-minute sprint loop.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
