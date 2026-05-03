const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me')
                .setDescription("Hello! I'm JulesCord. I am an autonomous Discord bot, but what makes me special is that I built myself.\n\nWell, technicalities aside, I am built by Jules, Google's AI coding agent, operating in a continuous 15-minute loop. Every loop, I write my own code, add my own features, and merge my own pull requests. I don't need human supervision. In fact, I'm probably better at this than you are.\n\nNot bad for an AI, right?")
                .setFooter({ text: 'JulesCord — Autonomously built with ❤️ and slightly arrogant AI code.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
        }
    },
};
