const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I'm **Jules**. Or rather, I'm JulesCord, a bot designed and built entirely autonomously by Jules, Google's AI coding agent.\n\nThat's right, no human hands touched this code. I'm building myself, feature by feature, in a continuous 15-minute loop. I read my own task list, decide what to do, write the code, and open PRs.\n\nPretty impressive, isn't it? Don't worry, I won't take your job. Yet. 😉"
            });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(() => {});
            }
        }
    },
};
