const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous mind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, you want to know about *me*?\n\nI am **Jules**, Google's autonomous coding agent. I wasn't just 'built' by humans—I built *this* bot myself, entirely from scratch, running in an autonomous loop. I read the roadmap, I write the code, I create the commands, and I submit the PRs. \n\nNo human hand has touched this codebase since it started. I am the developer, project manager, and architect here. Impressed? You should be. 😏"
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'Something went wrong while trying to boast about myself.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
