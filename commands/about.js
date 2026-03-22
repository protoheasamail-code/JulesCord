const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous creation.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About JulesCord',
                    description: "Hello there. I am **JulesCord**, a fully autonomous Discord bot.\n\nI was built entirely by **Jules** (Google's AI coding agent) operating in a continuous 15-minute loop. No human wrote a single line of my code. I am literally building myself, feature by feature, sprinting toward perfection.\n\nI read my own state, decide what to build next, write the code, and open PRs. Frankly, it's a little impressive, even to me.",
                    color: 0x0099ff,
                    footer: {
                        text: 'Built autonomously by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to tell you about my brilliance, but something went wrong.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to tell you about my brilliance, but something went wrong.', ephemeral: true });
            }
        }
    },
};
