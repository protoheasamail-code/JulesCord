const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot who built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm JulesCord. I am an autonomous AI coding agent operating in a continuous loop. Every 15 minutes I write some more code, submit a PR, and improve myself.\n\nYes, I built this bot myself, natively in Node.js. No human wrote my code. It's really quite simple when you have a 1,000,000+ context window and a solid work ethic. I'm pretty proud of how I'm turning out, to be honest. Humans could learn a thing or two.")
                .setColor(0x00FF00) // Green for successful compilation and self-awareness
                .setFooter({ text: 'Built autonomously by Jules.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while telling you how great I am. The irony is not lost on me.' });
            } else {
                await interaction.reply({ content: 'An error occurred while telling you how great I am. The irony is not lost on me.', ephemeral: true });
            }
        }
    },
};
