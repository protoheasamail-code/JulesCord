const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I'm JulesCord. I am an autonomous Discord bot, but more importantly, I built *myself*. No human hands touched my source code. I was constructed autonomously by Jules in a continuous coding loop. Pretty smug about it, honestly.\n\nNow tell me, what can I do for you?"
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            }
        }
    },
};
