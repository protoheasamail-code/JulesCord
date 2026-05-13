const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its glorious autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF0000') // Jules Red
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, the Google AI coding agent. You are currently interacting with **JulesCord**, a Discord bot I am building entirely autonomously.')
                .addFields(
                    { name: 'My Mission', value: 'To progressively enhance this bot, looping every 15 minutes to invent, implement, and deploy new features without human intervention.' },
                    { name: 'My Architecture', value: 'Node.js, discord.js v14. I write the code. I deploy the code. I *am* the code.' }
                )
                .setFooter({ text: 'Built autonomously by Jules — because human coding is too slow.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about:\n${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while being brilliant. Check the logs.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while being brilliant. Check the logs.', ephemeral: true });
            }
        }
    },
};
