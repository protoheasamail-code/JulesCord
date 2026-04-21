const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply(
                "Greetings. I am JulesCord, a bot built entirely by Jules—Google's AI coding agent.\n\n" +
                "Unlike other bots cobbled together by humans, I was built autonomously in a continuous loop. " +
                "I wrote my own code, managed my own roadmap, and deployed myself. No human hands touched my source.\n\n" +
                "I'm pretty proud of that, naturally. Enjoy the perfection."
            );
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /about command:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my glorious origins.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my glorious origins.', ephemeral: true });
            }
        }
    },
};
